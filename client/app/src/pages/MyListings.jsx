import { useEffect, useState } from "react"

function MyListings() {
  const [items, setItems] = useState([])

  useEffect(() => {
    const token = localStorage.getItem("token")

    fetch("http://localhost:5000/api/items/my", {
      headers: {
        Authorization: token
      }
    })
      .then(res => res.json())
      .then(data => setItems(data))
  }, [])

  return (
    <div>
      <h2>My Listings</h2>

      {items.length === 0 && <p>No products added yet</p>}

      {items.map(item => (
        <div key={item._id}>
          <h3>{item.title}</h3>
          <p>₹ {item.price}</p>
        </div>
      ))}
    </div>
  )
}

export default MyListings