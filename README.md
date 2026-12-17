# Veriqa CI Demo (Playwright POM)

Project mẫu tối giản theo cấu trúc **Page Object Model** (tham khảo từ `Automation_Bylateral`), gồm **3 test case Login** trên `https://veriqa-fe.vercel.app/login` để bạn kết nối và chạy thử với **Veriqa CI**.

## Cấu trúc thư mục

```text
Veriqa-CI-Demo/
├── .github/workflows/playwright.yml   # GitHub Actions workflow để Veriqa CI trigger
├── core/
│   ├── constants/url.constant.ts      # Đường dẫn (/login, /projects)
│   ├── fixtures/login.fixture.ts      # Fixture khởi tạo LoginPage
│   └── utils/                         # AssertionUtil, Logger
├── pages/
│   ├── base.page.ts                   # BasePage
│   └── login.page.ts                  # LoginPage (locators + actions)
├── test-data/auth/users.json          # Test data cho login sai mật khẩu
├── tests/e2e/auth/login.spec.ts       # 3 test cases gắn tag Veriqa (@SD100001..3)
├── playwright.config.ts
└── .env.staging
```

## 1. Chạy thử dưới máy local

```bash
cd D:\Veriqa\Veriqa-CI-Demo
npm install
npx playwright install chromium
```

Điền `TEST_USER_EMAIL` và `TEST_USER_PASSWORD` (và nếu muốn gửi report về Veriqa thì điền thêm `VERIQA_PROJECT_ID`, `VERIQA_API_TOKEN`) vào `.env.staging`, rồi chạy:

```bash
npm run test:headed
```

## 2. Gắn mã Test Case thật của bạn

Mở `tests/e2e/auth/login.spec.ts` và đổi 3 tag mẫu:
- `@SD100001` -> `@<MA_TC_1>` (Login thành công)
- `@SD100002` -> `@<MA_TC_2>` (Login sai mật khẩu)
- `@SD100003` -> `@<MA_TC_3>` (Login bỏ trống email/password)

## 3. Connect GitHub Actions với Veriqa CI

1. Tạo repo mới trên GitHub (ví dụ `veriqa-ci-demo`) và push thư mục này lên nhánh `main`.
2. Trên GitHub repo -> **Settings → Secrets and variables → Actions**, thêm các secrets:
   - `VERIQA_PROJECT_ID`: copy ở Veriqa (**Settings → API & integrations**)
   - `VERIQA_API_TOKEN`: tạo token có quyền `runs:write` ở Veriqa (**Settings → API & integrations**)
   - `TEST_USER_EMAIL` & `TEST_USER_PASSWORD`: tài khoản Veriqa hợp lệ để chạy case 1
   - *(Tuỳ chọn)* `VERIQA_API_URL`: mặc định `https://221.121.1.229.sslip.io`
3. Vào Veriqa -> **Settings → Continuous integration → Connect to CI**:
   - **Repository owner**: tài khoản/org GitHub của bạn
   - **Repository name**: `veriqa-ci-demo`
   - **Workflow**: `playwright.yml`
   - **Branch**: `main`
   - **GitHub token**: Personal Access Token (PAT) có quyền `workflow` & `repo` (hoặc đã kết nối GitHub ở Workspace)
4. Lưu lại và bấm **Run workflow** trên Veriqa để chạy thử!
