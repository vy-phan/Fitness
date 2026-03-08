import subprocess
import sys

def run_git_command(command):
    try:
        # Chạy lệnh shell và kiểm tra lỗi
        subprocess.run(command, shell=True, check=True)
    except subprocess.CalledProcessError as e:
        print(f"❌ Lỗi khi chạy lệnh: {command}")
        sys.exit(1)

def main():
    print("--- 🚀 AUTO GIT PUSH ---")
    
    # Kiểm tra xem người dùng có nhập message ngay lúc gọi lệnh không
    # Ví dụ: python git_auto.py "fix bug"
    if len(sys.argv) > 1:
        commit_message = sys.argv[1]
    else:
        # Nếu không nhập tham số thì mới hiện dòng nhập liệu
        commit_message = input("📝 Nhập nội dung commit: ")

    if not commit_message.strip():
        print("❌ Nội dung commit không được để trống!")
        return

    print("1️⃣  Đang Add file...")
    run_git_command("git add .")

    print(f"2️⃣  Đang Commit với nội dung: '{commit_message}'...")
    run_git_command(f'git commit -m "{commit_message}"')

    print("3️⃣  Đang Push lên server (nhánh hiện tại)...")
    # Dùng HEAD để tự động nhận diện nhánh (main/master/dev...)
    run_git_command("git push origin HEAD")

    print("✅ Xong! Code đã được đẩy lên.")

if __name__ == "__main__":
    main()