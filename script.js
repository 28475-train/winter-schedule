// JavaScriptコード
const scheduleData = [
    { date: "12/22", day: "月", class: "長野県入試即応ゼミ①", className: "zemi" },
    { date: "12/23", day: "火", class: "長野県入試即応ゼミ②", className: "zemi" },
    { date: "12/24", day: "水", class: "長野県入試即応ゼミ③", className: "zemi" },
    { date: "12/25", day: "木", class: "長野県入試即応ゼミ④", className: "zemi" },
    { date: "12/26", day: "金", class: "" },
    { date: "12/27", day: "土", class: "受験クラス①", className: "exam-class" },
    { date: "12/28", day: "日", class: "受験クラス②", className: "exam-class" },

    { date: "12/29", day: "月", class: "受験クラス③", className: "exam-class" },
    { date: "12/30", day: "火", class: "受験クラス④", className: "exam-class" },
    { date: "12/31", day: "水", class: "大みそかテストゼミ", className: "special" },
    { date: "1/1", day: "木", class: "(教室閉鎖)", className: "holiday" },
    { date: "1/2", day: "金", class: "(教室閉鎖)", className: "holiday" },
    { date: "1/3", day: "土", class: "受験クラス⑤", className: "exam-class" },
    { date: "1/4", day: "日", class: "受験クラス⑥", className: "exam-class" },

    { date: "1/5", day: "月", class: "受験クラス⑦", className: "exam-class" },
    { date: "1/6", day: "火", class: "受験クラス⑧", className: "exam-class" },
    { date: "1/7", day: "水", class: "(補習用予備日)", className: "holiday" },
    { date: "1/8", day: "木", class: "3学期授業開始", className: "holiday" },
    { date: "1/9", day: "金", class: "" },
    { date: "1/10", day: "土", class: "" },
    { date: "1/11", day: "日", class: "なが模試", className: "special" },
];

const daysOfWeek = ["月", "火", "水", "木", "金", "土", "日"];
const table = document.getElementById('scheduleTable');

// テーブルヘッダー (曜日) を作成
const thead = table.createTHead();
let row = thead.insertRow();
daysOfWeek.forEach(day => {
    const th = document.createElement("th");
    th.textContent = day;
    if (day === "土") { th.classList.add("day-sat"); }
    if (day === "日") { th.classList.add("day-sun"); }
    row.appendChild(th);
});

// テーブルボディ (日程) を作成
const tbody = table.createTBody();
let weekRow;

scheduleData.forEach((item, index) => {
    // 週の始め（月曜日）で新しい行を作成
    if (index % 7 === 0) {
        weekRow = tbody.insertRow();
    }

    const cell = weekRow.insertCell();

    // 曜日に応じたクラスを追加
    let dayClass = '';
    if (item.day === "日") {
        dayClass = 'day-sun';
    } else if (item.day === "土") {
        dayClass = 'day-sat';
    }
    cell.classList.add(dayClass);

    // 日付と講座名を挿入
    cell.innerHTML = `
        <span class="date">${item.date}</span>
        <span class="${item.className}">${item.class}</span>
    `;
});