type DeleteConfirmModalProps = {
  onConfirm: () => void
  onCancel: () => void
}

function DeleteConfirmModal({ onConfirm, onCancel }: DeleteConfirmModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center px-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-8 w-full max-w-sm text-center">
        <span className="text-5xl mb-4 block">🗑️</span>
        <h2 className="text-xl font-bold mb-2">Remove Item?</h2>
        <p className="text-gray-500 text-sm mb-8">
          Are you sure you want to remove this item from your cart?
        </p>
        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 border border-gray-700 py-3 text-sm uppercase tracking-widest hover:border-white transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 text-white py-3 text-sm uppercase tracking-widest hover:bg-red-700 transition"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

export default DeleteConfirmModal