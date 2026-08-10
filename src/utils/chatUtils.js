import { supabase } from '../lib/supabase';

let clientChannel = null;
let adminChannel = null;

export async function sendMessage(sender, message, isAdmin = false) {
  const { data, error } = await supabase
    .from('chat_messages')
    .insert([{
      sender,
      message,
      is_admin: isAdmin,
      room: 'general'
    }])
    .select();
  
  if (error) {
    console.error('Error sending message:', error);
    return null;
  }
  return data;
}

export async function getMessages() {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*')
    .order('created_at', { ascending: true })
    .limit(50);
  
  if (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
  return data;
}

export function subscribeToMessages(callback, isAdmin = false) {
  const channelName = isAdmin ? 'chat-room-admin' : 'chat-room-client';
  
  if (isAdmin && adminChannel) {
    adminChannel.unsubscribe();
    supabase.removeChannel(adminChannel);
  }
  if (!isAdmin && clientChannel) {
    clientChannel.unsubscribe();
    supabase.removeChannel(clientChannel);
  }
  
  const channel = supabase
    .channel(channelName)
    .on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'chat_messages'
    }, (payload) => {
      callback(payload.new);
    })
    .subscribe();

  if (isAdmin) adminChannel = channel;
  else clientChannel = channel;

  return channel;
}

export function unsubscribeFromMessages(isAdmin = false) {
  const channel = isAdmin ? adminChannel : clientChannel;
  if (channel) {
    channel.unsubscribe();
    supabase.removeChannel(channel);
    if (isAdmin) adminChannel = null;
    else clientChannel = null;
  }
}