// Footer Component
// Injects footer HTML at the end of page-wrapper

(function () {
    const currentYear = new Date().getFullYear();

    const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <a href="index.html" class="logo">GPA<span>Calculator</span></a>
            <p class="footer-text">เครื่องมือคำนวณเกรดเฉลี่ยออนไลน์ ใช้งานง่าย รวดเร็ว และแม่นยำ สำหรับนักเรียนนักศึกษาทุกระดับ</p>
          </div>
          
          <div class="footer-links">
            <h4>เมนูหลัก</h4>
            <ul>
              <li><a href="index.html">หน้าแรก</a></li>
              <li><a href="gpa-calculator.html">คำนวณ GPA รวม</a></li>
              <li><a href="subject-grade.html">คำนวณเกรดรายวิชา</a></li>
            </ul>
          </div>
          
          <div class="footer-links">
            <h4>เกี่ยวกับ</h4>
            <ul>
              <li><a href="#">วิธีใช้งาน</a></li>
              <li><a href="#">เกณฑ์การให้เกรด</a></li>
              <li><a href="#">ติดต่อเรา</a></li>
            </ul>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${currentYear} GPA Calculator. สร้างด้วย ❤️ สำหรับนักเรียนนักศึกษาไทย</p>
        </div>
      </div>
    </footer>
  `;

    // Find page-wrapper or append to body
    const pageWrapper = document.querySelector('.page-wrapper');
    if (pageWrapper) {
        pageWrapper.insertAdjacentHTML('beforeend', footerHTML);
    } else {
        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
})();
