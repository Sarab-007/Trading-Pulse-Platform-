export default function ErrorState({ message }) {
  return (
    <div className="p-4 border border-red-300 bg-red-50 text-red-700 rounded">
      ⚠️ {message}
    </div>
  )
}
