let bookList = [];

let bookCount = parseInt(prompt("Bạn muốn trả bao nhiêu cuốn sách?"));

if (bookCount > 0) {
    for (let i = 1; i <= bookCount; i++) {
        let bookTitle = prompt(`Nhập tên cuốn sách thứ ${i}:`);
        
        bookList.push(bookTitle);
    }

    console.log("Tổng số sách đã được trả: " + bookList.length);

    console.log("Danh sách sách đã trả:");
    for (let i = 0; i < bookList.length; i++) {
        console.log(`${i + 1}. ${bookList[i]}`);
    }
} else {
    console.log("Số lượng không hợp lệ!");
}