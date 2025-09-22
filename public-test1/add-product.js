    const greetingtoAd = document.getElementById('greetingtoAd');

    // Kiểm tra token từ localStorage
    async function authAdminProfile() {
    const token = localStorage.getItem('token');
    console.log("local TOKEN của add-product.html", token);

    try {
        const response = await fetch('/admin/profile', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });

        if (!response.ok) {
            throw new Error(`Network response was not ok, status: ${response.status}`);
            
        }

        const data = await response.json();
        greetingtoAd.innerHTML = `<p>Welcome, ${data.account_name}</p>`;

        // Tiếp theo, tải HTML trang add-product sau khi xác thực thành công
        const htmlResponse = await fetch('/admin/add-products', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });

        // const htmlContent = await htmlResponse.text();
        // document.body.innerHTML = htmlContent;

    } catch (error) {
        console.log('Error in loadGreeting:', error);
        
        // document.body.innerHTML = "YOU DO NOT HAVE AUTHORITY TO ACCESS THIS SITE!";  
    }
}
    authAdminProfile();

    async function fetchDataAfterRedirect() {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Bạn chưa đăng nhập!");
            return;
        }

        const response = await fetch('/admin/profile', {
            method: "GET",
            headers: { "Authorization": `Bearer ${token}` }
        });

        if (!response.ok) {
            document.body.innerHTML = "<h1>YOU DO NOT HAVE AUTHORITY TO ACCESS THIS PAGE!</h1>";
        }
    }

    // Gọi `fetch()` ngay khi trang mới tải
    document.addEventListener("DOMContentLoaded", fetchDataAfterRedirect);
