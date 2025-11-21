async function loadItems() {
  try {
    const res = await fetch("/api/items");
    if (!res.ok) throw new Error("Network response was not ok");

    const data = await res.json();
    const output = document.getElementById("output");
    output.innerHTML = "";

    data.forEach(item => {
      const html = `
        <div class="item-box">
          <img src="${item.img}" alt="${item.name}" class="item-img">
          <h3>${item.name}</h3>
          <p>${item.desc ? item.desc : ""}</p>
          <p>Price: $${item.price}</p>
        </div>
      `;
      output.innerHTML += html;
    });

  } catch (err) {
    document.getElementById("output").innerHTML = `<p>Error: ${err.message}</p>`;
  }
}

document.getElementById("loadBtn").addEventListener("click", loadItems);
