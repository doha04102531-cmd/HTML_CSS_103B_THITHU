let listProduct =[
   {id:1, name:"Laptop SLim 5", price:20000000, inventory:31 }, 
   {id:2, name:"Chuột gaming HSK", price:1800000, inventory:8 }, 
   {id:3, name:"Bàm phím KZ641" , price:1000000, inventory:2 }, 
   {id:4, name:"Áo Polo AYLS" , price:500000 , inventory:7 }, 
   {id:5, name:"Cà Phê Muối Chú Long" , price:200000 , inventory:23 },
];
 const saveTodos = () => {
            localStorage.setItem('listProduct',JSON.stringify(listProduct));
        };
const loadTodos = () => {
const data = localStorage.getItem('listProduct');
    if(data){
        listProduct = JSON.parse(data)
    }
    };

const renderProduct = () => {
    loadTodos();
    let table = document.getElementById("tbody");

        table.innerHTML = "";
  

        listProduct.forEach((product, index) => {
            let tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${product.price}</td>
                <td>${product.inventory}</td>
                <td>
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${product.id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${product.id})">✕ Xóa</button>
                </td>

            `;
            table.appendChild(tr);
        });
};
renderProduct();


//thêm
let nameInput = document.getElementById("iName");
let priceInput = document.getElementById("iPrice");
let inventoryInput = document.getElementById("iStock");
let buttonAddProduct = document.getElementById("btnSubmit");

buttonAddProduct.addEventListener("click", (e) => {

    e.preventDefault();

    let name = nameInput.value.trim();
    let price = priceInput.value.trim();
    let inventory = inventoryInput.value.trim();


    if (name === "" || price ==="" || inventory === "") {
        alert("Vui lòng Không được để trống");
        return;
    }
    if (listProduct.some(p => p.name.toLowerCase() === name.toLowerCase())) {
    alert("Tên sản phẩm đã tồn tại.");
    return;
  }

    if (price < 0) {
        alert("Giá phải là số dương lớn hơn 0");
        return;
    }

    if (inventory < 0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0");
        return;
    }

    let newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        inventory: inventory,
    };
    listProduct.push(newProduct);
      alert("Thêm sản phẩm thành công!");
    saveTodos();
    renderProduct(); 

    nameInput.value = "";
    priceInput.value = ""; 
    inventoryInput.value = "";
});

let deleteProduct = (id) => {
  if (confirm("Bạn có chắc muốn xóa sản phẩm không?")) {
    listProduct = listProduct.filter(p => p.id !== id);
    saveTodos();
    renderProduct();
    alert("Xóa sản phẩm thành công!");
  }
};

