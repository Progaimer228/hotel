export default function SuccessScreen({ requestCode, service, onNewRequest }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 text-center shadow-lg">
        <div className="text-6xl mb-4">✅</div>
        <h1 className="text-2xl font-bold mb-2">Thank You!</h1>
        <p className="text-gray-500 mb-6">Your request has been created</p>
        
        <div className="bg-orange-50 rounded-xl p-4 mb-6">
          <p className="text-sm text-gray-500 mb-2">Request Code</p>
          <p className="text-2xl font-mono font-bold text-orange-600 tracking-wider">
            {requestCode}
          </p>
        </div>
        
        <div className="text-left text-sm text-gray-500 space-y-2 mb-6">
          <p>📋 Please show this code to hotel staff</p>
          <p>🏨 Or contact reception desk</p>
          <p>✨ Your request will be processed within 15 minutes</p>
        </div>
        
        <button
          onClick={onNewRequest}
          className="w-full bg-orange-600 text-white py-3 rounded-xl font-semibold hover:bg-orange-700 transition-all"
        >
          Make another request →
        </button>
      </div>
    </div>
  );
}