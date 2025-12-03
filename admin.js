fetch("/api/orders")
  .then(res => res.json())
  .then(data => {
    const table = document.getElementById("ordersTable");
    table.innerHTML = "";

    data.forEach(order => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${order.id}</td>
        <td>${new Date(order.date).toLocaleString()}</td>
        <td>₹${order.total}</td>
        <td>
          ${order.items.map(i => `ID: ${i.id} — Qty: ${i.qty}`).join("<br>")}
        </td>
      `;

      table.appendChild(row);
    });
  })
  .catch(err => {
    console.error("Failed to load orders", err);
  });


  data.forEach(order => {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${order.id}</td>
    <td>${new Date(order.date).toLocaleString()}</td>
    <td>₹${order.total}</td>
    <td>
      ${order.items.map(i => `ID: ${i.id} — Qty: ${i.qty}`).join("<br>")}
    </td>
    <td>
      <button class="doneBtn" data-id="${order.id}" style="
          background: green;
          color: white;
          padding: 6px 10px;
          border: 0;
          border-radius: 4px;
          cursor: pointer;">
        ✔ Done
      </button>
    </td>
  `;

  table.appendChild(row);
});

