let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let bookCount = parseInt(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"));

if (bookCount > 0) {
    for (let i = 0; i < bookCount; i++) {
        console.log(`--- Nhập sách thứ ${i + 1} ---`);
        
        let id;
        while (true) {
            id = prompt(`Nhập mã sách thứ ${i + 1}:`);
            if (id && !booksId.includes(id)) break;
            alert("Mã sách không được để trống và phải là duy nhất!");
        }

        let name = prompt(`Nhập tên sách cho mã ${id}:`);
        let category = prompt(`Nhập các thể loại (cách nhau bởi dấu phẩy, ví dụ: Lập trình,Web):`);
        let quantity = parseInt(prompt(`Nhập số lượng tồn kho của "${name}":`));

        booksId.push(id);
        booksName.push(name);
        booksCategory.push(category);
        inventoryQuantity.push(quantity);
    }

    let programmingCount = 0;
    for (let i = 0; i < booksCategory.length; i++) {
        if (booksCategory[i].toLowerCase().includes("lập trình")) {
            programmingCount++;
        }
    }
    console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${programmingCount}`);

    console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
    let foundBoth = false;
    for (let i = 0; i < booksCategory.length; i++) {
        if (booksCategory[i].includes("JavaScript") && booksCategory[i].includes("Web")) {
            console.log(booksId[i]);
            foundBoth = true;
        }
    }
    if (!foundBoth) console.log("Không có sách nào thỏa mãn.");

    let minIndex = 0;
    for (let i = 1; i < inventoryQuantity.length; i++) {
        if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
            minIndex = i;
        }
    }
    console.log("Loại sách có số lượng tồn kho thấp nhất:");
    console.log(`Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`);

} else {
    console.log("Số lượng nhập không hợp lệ.");
}