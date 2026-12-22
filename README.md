# React Mini Projects

Hai bài thực hành React 18 trong một ứng dụng. Bản cuối của tài liệu React_Mini_Projects_TicTacToe_Photos.docx.

## Chạy trên máy

Cài Node.js kèm npm. Giải nén, mở thư mục chứa package.json trong VS Code rồi chọn Terminal → New Terminal.

```sh
npm install
npm start
```

Mở http://localhost:3000 hoặc địa chỉ hiển thị trong terminal. Dừng bằng Ctrl+C. Tạo bản phát hành với `npm run build`.

## Học theo tài liệu

- Trang 2–4 giới thiệu index.js, JSX, props, sự kiện và state. Các bài tập ngắn trong Word có thể thực hành ở bản sao của App.js.
- Trang 5–8 nằm trong src/components/tic-tac-toe. Đọc Cell → Board → winner → reducer → Game. Thử bấm lần lượt các ô 1, 4, 2, 5, 3 để X thắng rồi bấm Chơi lại.
- Trang 9–10 giới thiệu các cách viết CSS. Dự án này dùng CSS thông thường.
- Trang 11–13 nằm trong src/components/photos. Photos dùng Axios gọi Lorem Picsum qua Internet, tải 8 ảnh mỗi lần. PhotoItem hiển thị từng ảnh. Không cần API key.
- Trang 14–15 dùng src/App.js ghép hai tab. Thử chơi vài nước, mở Photos App rồi quay lại bàn cờ để kiểm tra trạng thái.

## Đưa lên GitHub

Tạo repository trống trên GitHub. Thay URL ví dụ bằng URL repo của bạn rồi chạy trong thư mục chứa package.json.

```sh
git init
git add .
git status
git commit -m "Add Tic-tac-toe and Photos App"
git branch -M main
git remote add origin https://github.com/USERNAME/react-mini-projects.git
git push -u origin main
```
