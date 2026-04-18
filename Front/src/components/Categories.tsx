type Category = {
  id: number
  name: string
  image: string
  itemCount: number
}
const categories: Category[] = [
  { id: 1, name: "Men's Wear", image: "👔", itemCount: 42 },
  { id: 2, name: "Women's Wear", image: "👗", itemCount: 58 },
  { id: 3, name: "Accessories", image: "👜", itemCount: 24 },
  { id: 4, name: "Footwear", image: "👟", itemCount: 36 },
]
function Categories() {
  return (
    <section className="px-10 py-20 border-b border-gray-800">
      <div className="text-center mb-12">
        <p className="text-sm tracking-widest text-gray-500 uppercase mb-2">Browse By</p>
        <h2 className="text-4xl font-bold">Categories</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((category: Category) => (
          <div
            key={category.id}
            className="flex flex-col items-center justify-center bg-gray-900 border border-gray-800 rounded-lg py-10 gap-4 hover:border-gray-500 cursor-pointer transition"
          >
            <span className="text-5xl">{category.image}</span>
            <h3 className="text-lg font-semibold">{category.name}</h3>
            <p className="text-sm text-gray-500">{category.itemCount} items</p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Categories