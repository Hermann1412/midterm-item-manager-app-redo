import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  /*down here are given refs and states*/
  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  //beginning of code to be completed
  const [category, setCategory] = useState("stationary");
  const [price, setPrice] = useState("");
  const [nextId, setNextId] = useState(1);

  const addItem = () => {
    const nameValue = itemName.current.value.trim();

    //this is the validation for empty item ...
  if (nameValue === "") {
    setErrorMsg("Item name cannot be empty.");
    return;
  }

  const duplicate = items.some(
    (item) => item.name.toLowerCase() === nameValue.toLowerCase());
  
  if (duplicate) {
    setErrorMsg("Item name must be unique.");
    return;
  }

  if (category === "") {
    setErrorMsg("Please select a category.");
    return;
  }

  if (price < 0) {
    setErrorMsg("Price cannot be less than zero...");
    return;
  }


// here the code will add the new item to the items state
  setItems([
    ...items,
    {
      id: nextId,
      name: nameValue,
      category: category,
      price: parseFloat(price).toFixed(2)
    },
  ]);

  setNextId(nextId + 1);
  itemName.current.value = "";
  setCategory("stationary");
  setPrice("");
  setErrorMsg("");
};

const deleteItem = (id) => {
  setItems(items.filter((item) => item.id !== id));
};
  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {
              items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>
                    {item.category === "stationary" && (<img src={stationaryLogo} alt="Stationary" width="20" />)}

                    {item.category === "kitchenware" && (<img src={kitchenwareLogo} alt="Kitchenware" width="20" />)}

                    {item.category === "appliance" && (<img src={applianceLogo} alt="Appliance" width="20" />)}
                  </td>
                  <td>${item.price}</td>
                  <td>
                    <img
                      src={deleteLogo}
                      alt="Delete"
                      width="20"
                      style={{ cursor: "pointer" }}
                      onClick={() => deleteItem(item.id)}
                    />
                  </td>
                </tr>
              ))
            }

            {/* here comes the form ... */}
            <tr>
              <td>-</td>
              <td>
                <input type="text" ref={itemName} />
              </td>
              <td>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="stationary">Stationary</option>
                  <option value="kitchenware">Kitchenware</option>
                  <option value="appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </td>
              <td>
                <button onClick={addItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id ="error-message">{errorMsg}</div>
    </>
  );
}

export default ItemManager