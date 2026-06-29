// ข้อมูลเริ่มต้นสำหรับระบบห้องเรียนพิเศษ Sci-Math (Mock Data)
const defaultStudentsData = [
    { id: "55401", name: "เด็กชายจิรพัฒน์ รักษ์ดี", class: "ม.1/1 (ห้องเรียนพิเศษ Sci-Math)", subject: "คณิตศาสตร์เพิ่มเติม", task: "ใบงานที่ 1 เรื่องเซต", status: "ส่งแล้ว" },
    { id: "55401", name: "เด็กชายจิรพัฒน์ รักษ์ดี", class: "ม.1/1 (ห้องเรียนพิเศษ Sci-Math)", subject: "ฟิสิกส์เบื้องต้น", task: "บันทึกผลแล็บการตกอิสระ", status: "ค้างส่ง" },
    { id: "55401", name: "เด็กชายจิรพัฒน์ รักษ์ดี", class: "ม.1/1 (ห้องเรียนพิเศษ Sci-Math)", subject: "เคมีพื้นฐาน", task: "แบบฝึกหัดตารางธาตุ", status: "ส่งแล้ว" },
    { id: "55402", name: "เด็กหญิงกัญญาณัฐ เรียนเก่ง", class: "ม.1/1 (ห้องเรียนพิเศษ Sci-Math)", subject: "คณิตศาสตร์เพิ่มเติม", task: "ใบงานที่ 1 เรื่องเซต", status: "ส่งแล้ว" },
    { id: "55402", name: "เด็กหญิงกัญญาณัฐ เรียนเก่ง", class: "ม.1/1 (ห้องเรียนพิเศษ Sci-Math)", subject: "ฟิสิกส์เบื้องต้น", task: "บันทึกผลแล็บการตกอิสระ", status: "ส่งแล้ว" }
];

// ดึงข้อมูลจาก LocalStorage หรือถ้าไม่มีให้ใช้ค่าเริ่มต้น
let systemData = JSON.parse(localStorage.getItem('smartTrackerData')) || defaultStudentsData;

// ฟังก์ชันเซฟข้อมูลลงหน่วยความจำ
function saveToStorage() {
    localStorage.setItem('smartTrackerData', JSON.stringify(systemData));
}

// ==========================================
// [ส่วนงานของหน้าบ้านสำหรับผู้ปกครอง]
// ==========================================
function searchStudentData() {
    const inputId = document.getElementById('studentIdInput').value.trim();
    const errorMsg = document.getElementById('errorMsg');
    const resultDashboard = document.getElementById('resultDashboard');

    // กรองหาข้อมูลทุกชิ้นงานที่เป็นของรหัสที่ค้นหา
    const studentRecords = systemData.filter(student => student.id === inputId);

    if (studentRecords.length === 0) {
        errorMsg.classList.remove('hidden');
        resultDashboard.classList.add('hidden');
        return;
    }

    errorMsg.classList.add('hidden');
    resultDashboard.classList.remove('hidden');

    // แสดงผลข้อมูลทั่วไปของนักเรียน
    document.getElementById('studentName').innerText = studentRecords[0].name;
    document.getElementById('studentClass').innerText = `<i class="fas fa-graduation-cap mr-1"></i> ชั้น ${studentRecords[0].class}`;

    // คำนวณสรุปสถิติจำนวนงาน
    const total = studentRecords.length;
    const completed = studentRecords.filter(r => r.status === "ส่งแล้ว").length;
    const pending = total - completed;

    document.getElementById('totalTasks').innerHTML = `${total} <span class="text-sm font-normal text-gray-500">ชิ้น</span>`;
    document.getElementById('subTasks').innerHTML = `${completed} <span class="text-sm font-normal text-gray-500">ชิ้น</span>`;
    document.getElementById('pendingTasks').innerHTML = `${pending} <span class="text-sm font-normal text-gray-500">ชิ้น</span>`;

    // เรนเดอร์ตารางแจกแจงรายวิชา
    const tableBody = document.getElementById('taskTableBody');
    tableBody.innerHTML = '';

    studentRecords.forEach(record => {
        const statusBadge = record.status === "ส่งแล้ว"
            ? `<span class="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold"><i class="fas fa-check mr-1"></i> เรียบร้อย</span>`
            : `<span class="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-semibold"><i class="fas fa-clock mr-1"></i> ค้างส่ง</span>`;

        const row = `
            <tr class="hover:bg-gray-50/80 transition-colors">
                <td class="py-4 px-6 font-bold text-gray-700">${record.subject}</td>
                <td class="py-4 px-6 text-gray-500">${record.task}</td>
                <td class="py-4 px-6 text-center">${statusBadge}</td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// ==========================================
// [ส่วนงานของหลังบ้านแอดมินควบคุมข้อมูล]
// ==========================================
function renderAdminTable() {
    const adminTableBody = document.getElementById('adminTableBody');
    if (!adminTableBody) return; // ป้องกัน Error ถ้าเรียกหน้านี้จากหน้าหลัก index.html

    adminTableBody.innerHTML = '';
    systemData.forEach((item, index) => {
        const badgeColor = item.status === "ส่งแล้ว" ? "text-emerald-600 bg-emerald-50" : "text-pink-600 bg-pink-50";
        const row = `
            <tr class="hover:bg-gray-50">
                <td class="p-3 font-mono text-xs">${item.id}</td>
                <td class="p-3">
                    <div class="font-medium text-gray-800">${item.name}</div>
                    <div class="text-xs text-gray-400">${item.class}</div>
                </td>
                <td class="p-3">
                    <div class="font-semibold text-slate-700 text-xs">${item.subject}</div>
                    <div class="text-xs text-gray-500">${item.task}</div>
                </td>
                <td class="p-3 text-center">
                    <span class="px-2 py-0.5 rounded text-xs font-bold ${badgeColor}">${item.status}</span>
                </td>
                <td class="p-3 text-center">
                    <button onclick="deleteRecord(${index})" class="text-red-500 hover:text-red-700 p-1 transition">
                        <i class="fas fa-minus-circle"></i> ลบ
                    </button>
                </td>
            </tr>
        `;
        adminTableBody.innerHTML += row;
    });
}

// ฟังก์ชันเพิ่มข้อมูลหรืออัปเดตงานใหม่จากฟอร์มหลังบ้าน
function addOrUpdateData() {
    const id = document.getElementById('admId').value.trim();
    const name = document.getElementById('admName').value.trim();
    const className = document.getElementById('admClass').value;
    const subject = document.getElementById('admSubject').value.trim();
    const taskName = document.getElementById('admTaskName').value.trim();
    const status = document.getElementById('admStatus').value;

    if (!id || !name || !subject || !taskName) {
        alert("กรุณากรอกข้อมูลให้ครบทุกช่องก่อนบันทึก!");
        return;
    }

    // ทำการ Push ข้อมูลชุดใหม่เข้าไปในระบบ
    systemData.push({ id, name, class: className, subject, task: taskName, status });
    saveToStorage();
    renderAdminTable();

    // ล้างฟอร์มพิมพ์หลังจากบันทึกข้อมูลสำเร็จ (ยกเว้นชื่อ-รหัส-ห้อง เพื่อให้คีย์งานวิชาอื่นต่อได้ง่ายขึ้น)
    document.getElementById('admSubject').value = '';
    document.getElementById('admTaskName').value = '';
    alert("อัปเดตสถานะงานเรียบร้อยแล้ว!");
}

// ฟังก์ชันลบงานเฉพาะรายการ
function deleteRecord(index) {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการลบภาระงานของนักเรียนรายการนี้?")) {
        systemData.splice(index, 1);
        saveToStorage();
        renderAdminTable();
    }
}

// ฟังก์ชันเคลียร์ฐานข้อมูลทั้งหมด
function clearAllData() {
    if (confirm("แจ้งเตือนแอดมิน: คุณต้องการลบฐานข้อมูลทั้งหมดในระบบใช่หรือไม่? ข้อมูลจะไม่สามารถกู้คืนได้")) {
        systemData = [];
        saveToStorage();
        renderAdminTable();
    }
}