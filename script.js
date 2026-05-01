document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    console.log("กำลังส่งข้อมูลล็อกอิน...");
    
    // ฟังก์ชันเบื้องต้นสำหรับตรวจสอบ
    if (username && pass) {
        alert("กำลังเชื่อมต่อระบบ VisionGrid สำหรับ: " + username);
        
        // ตรงนี้คือจุดที่เราจะใช้ 'fetch' เพื่อส่งไปหา Database 
        // เช่นไปที่ฟังก์ชัน create_new_member ที่เราคุยกันก่อนหน้านี้
    } else {
        alert("กรุณากรอกข้อมูลให้ครบถ้วน");
    }
});