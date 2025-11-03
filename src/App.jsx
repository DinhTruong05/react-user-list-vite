import { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css"; // Import file CSS chứa style

function App() {
    // Khởi tạo state để lưu danh sách người dùng
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // Gọi API lấy danh sách người dùng khi component được mount
        axios
            .get("http://localhost:3001/users")
            .then((res) => {
                setUsers(res.data); // Lưu dữ liệu vào state
            })
            .catch((err) => {
                console.error("Lỗi khi gọi API:", err); // In lỗi nếu API thất bại
            });
    }, []);

    return (
        <div className="user-list-container"> {/* Khối bao toàn giao diện, căn giữa */}
            <div className="user-list-card"> {/* Khung trắng, bo góc, đổ bóng */}
                <h1 className="user-list-title">
                    <span className="title-icon">📋</span> {/* Icon tiêu đề */}
                    Danh sách người dùng
                </h1>

                <div className="user-list-content">
                    {users.length > 0 ? (
                        <ul className="user-list"> {/* Nếu có dữ liệu, hiển thị danh sách */}
                            {users.map((user) => (
                                <li key={user.id} className="user-item"> {/* Một người dùng */}
                                    <div className="user-avatar"> {/* Avatar tròn */}
                                        <span className="avatar-icon">👤</span>
                                    </div>
                                    <div className="user-info"> {/* Thông tin bên phải avatar */}
                                        <h3 className="user-name">{user.name}</h3> {/* Tên người dùng */}
                                        <p className="user-birthday">Sinh năm {user.birthday}</p> {/* Năm sinh */}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        // Nếu chưa có dữ liệu, hiển thị khối loading
                        <div className="loading">
                            <div className="loading-spinner"></div> {/* Vòng tròn quay */}
                            <p>Đang tải danh sách người dùng...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App; // Export component để dùng trong ứng dụng