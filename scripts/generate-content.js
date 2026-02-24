const fs = require('fs');
const path = require('path');

const raw = fs.readFileSync(path.join(__dirname, '..', 'sangthe.txt'), 'utf-8')
    .replace(/\r/g, '')
    .replace(/—/g, '');
const lines = raw.split('\n');

function esc(s) {
    return s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$/g, '\\$');
}

function formatAPA(text, url) {
    let cleanedTitle = text.replace(/ - YouTube$/, '').replace(/ - Huấn Giáo$/, '').split(', truy cập')[0].trim();
    if (!cleanedTitle) {
        if (url) {
            const parts = url.split('/');
            cleanedTitle = parts[parts.length - 1].replace(/-/g, ' ');
        } else {
            cleanedTitle = "Tài liệu Thần học Công giáo";
        }
    }
    return `<i>${cleanedTitle}</i>. (2026). Truy cập ngày 23 tháng 2 năm 2026, từ ${url}`;
}

const sections = [
    {
        id: 'nguyen-tac-chu-giai',
        title: lines[2],
        paragraphs: [lines[3], lines[4], lines[5]],
    },
    {
        id: 'than-hoc-sang-tao',
        title: lines[6],
        paragraphs: [
            lines[7],
            lines[8],
            "Về phương diện khảo cổ và lịch sử Cận Đông cổ đại, trình thuật Sáng Thế thường được các học giả đối chiếu với sử thi sáng thế của Babylon là Enuma Elish (khoảng 1800 TCN). Cả hai đều có sự tương đồng về cấu trúc như tuần tự xuất hiện của ánh sáng, vòm trời, đất liền, các tinh tú và sự nghỉ ngơi của thần linh. Điểm tương đồng ngôn ngữ rõ rệt nhất là từ tehom (vực thẳm/nước sâu hỗn mang) trong tiếng Do Thái có chung nguồn gốc với nữ thần Tiamat của Babylon.27",
            "Tuy nhiên, sự khác biệt nền tảng thần học mới là điều thiết yếu: Sáng Thế trình bày một hành động sáng tạo độc thần (Monotheism), nơi Thiên Chúa dựng nên vũ trụ từ hư vô (creatio ex nihilo) và vượt lên mọi thụ tạo 27. Ngược lại, Enuma Elish là một trình thuật đa thần, nơi vũ trụ hình thành từ cuộc chiến đẫm máu giữa thần Marduk và ác thần Tiamat. Hình ảnh con người trong Enuma Elish chỉ là những nô lệ được tạo ra từ máu của thần linh để phục dịch, trong khi Sáng Thế tôn vinh tột độ con người như một Imago Dei (Hình ảnh Thiên Chúa), được đặt lên thống trị và canh tác vạn vật.27",
        ],
        table: {
            headers: [lines[10], lines[11], lines[12]],
            rows: [
                [lines[13], lines[14], lines[15]],
                [lines[16], lines[17], lines[18]],
                [lines[19], lines[20], lines[21]],
                [lines[22], lines[23], lines[24]],
            ],
        },
        afterTableParagraphs: [lines[26]],
    },
    {
        id: 'quan-diem-tien-hoa',
        title: lines[27],
        paragraphs: [lines[28], lines[29]],
    },
    {
        id: 'nhan-hoc-cong-giao',
        title: lines[30],
        paragraphs: [lines[31], lines[32], lines[33]],
    },
    {
        id: 'su-sa-nga',
        title: lines[34],
        paragraphs: [lines[35], lines[36], lines[37], lines[38]],
        subItems: [
            { label: 'Bản văn Do Thái (Masoretic Text - HR)', text: lines[39] },
            { label: 'Bản Bảy Mươi (Septuagint - LXX)', text: lines[40] },
            { label: 'Bản Phổ Thông (Vulgate)', text: lines[41] },
        ],
    },
    {
        id: 'lich-su-cuu-do',
        title: lines[42],
        paragraphs: [lines[43], lines[44]],
    },
    {
        id: 'tien-trung-hoc',
        title: lines[45],
        paragraphs: [lines[46]],
    },
    {
        id: 'adam-moi-eva-moi',
        title: lines[47],
        paragraphs: [lines[48], lines[49], lines[50]],
    },
    {
        id: 'hien-te-isaac',
        title: lines[51],
        paragraphs: [lines[52], lines[53], lines[54]],
    },
    {
        id: 'melchizedek',
        title: lines[55],
        paragraphs: [lines[56], lines[57], lines[58]],
    },
    {
        id: 'giuse-hinh-anh',
        title: lines[59],
        paragraphs: [lines[60], lines[61]],
        table: {
            headers: [lines[63], lines[64], lines[65]],
            rows: [
                [lines[66], lines[67], lines[68]],
                [lines[69], lines[70], lines[71]],
                [lines[72], lines[73], lines[74]],
                [lines[75], lines[76], lines[77]],
                [lines[78], lines[79], lines[80]],
                [lines[81], lines[82], lines[83]],
                [lines[84], lines[85], lines[86]],
            ],
        },
        afterTableParagraphs: [lines[88]],
    },
];

const references = [];
for (let i = 94; i <= 119; i++) {
    const line = lines[i];
    if (!line || !line.trim()) continue;
    const urlMatch = line.match(/(https?:\/\/[^\s,]+)/);
    const url = urlMatch ? urlMatch[1] : '';
    const text = line.trim();
    references.push({
        id: references.length + 1,
        text,
        url,
        apaFormatted: formatAPA(text, url)
    });
}

references.push({
    id: references.length + 1,
    text: "So sánh Sách Sáng Thế và sử thi Enuma Elish của Babylon",
    url: "https://www.deliriumsrealm.com/genesis-creation/",
    apaFormatted: "<i>Genesis vs Babylonian Creation Epic (Enuma Elish)</i>. (2026). DeliriumsRealm. Truy cập ngày 24 tháng 2 năm 2026, từ https://www.deliriumsrealm.com/genesis-creation/"
});

let ts = `import { ReportContent } from './types';\n\nexport const reportContent: ReportContent = {\n  title: \`${esc(lines[0])}\`,\n`;
ts += `  abstract: \`Báo cáo nghiên cứu học thuật này phân tích Sách Sáng Thế theo ba chiều kích cốt lõi của thần học Công giáo: Chú giải văn bản, Nhân chủng học, và Tiên trưng học (Typology). Thay vì tiếp cận với chủ nghĩa duy văn tự, nghiên cứu đối chiếu các trình thuật sáng tạo với bối cảnh Cận Đông cổ đại (như sử thi Enuma Elish) để làm nổi bật tính độc thần và phẩm giá siêu việt của con người (Imago Dei). Báo cáo cũng đào sâu vào lịch sử cứu độ qua cầu nối Cựu Ước - Tân Ước, chứng minh cách các hình mẫu cổ đại như Isaac, Melchizêđê, và Giuse là những hình bóng báo trước trọn vẹn của Chúa Giêsu Kitô.\`,\n`;
ts += `  introduction: \`${esc(lines[1])}\`,\n  sections: [\n`;

for (const s of sections) {
    ts += `    {\n      id: "${s.id}",\n      title: \`${esc(s.title)}\`,\n      paragraphs: [\n`;
    for (const p of s.paragraphs) {
        ts += `        \`${esc(p)}\`,\n`;
    }
    ts += `      ],\n`;

    if (s.table) {
        ts += `      tables: [{\n        headers: [${s.table.headers.map(h => `\`${esc(h)}\``).join(', ')}],\n        rows: [\n`;
        for (const row of s.table.rows) {
            ts += `          [${row.map(c => `\`${esc(c)}\``).join(', ')}],\n`;
        }
        ts += `        ],\n      }],\n`;
    }
    ts += `    },\n`;
}

ts += `  ],\n  conclusionTitle: \`${esc(lines[89])}\`,\n  conclusionParagraphs: [\n`;
ts += `    \`${esc(lines[90])}\`,\n    \`${esc(lines[91])}\`,\n    \`${esc(lines[92])}\`,\n  ],\n`;
ts += `  references: [\n`;
for (const r of references) {
    ts += `    { id: ${r.id}, text: \`${esc(r.text)}\`, url: \`${esc(r.url)}\`, apaFormatted: \`${esc(r.apaFormatted)}\` },\n`;
}
ts += `  ],\n};\n\n`;

ts += `export const afterTableParagraphs: Record<string, string[]> = {\n`;
for (const s of sections) {
    if (s.afterTableParagraphs) {
        ts += `  "${s.id}": [\n`;
        for (const p of s.afterTableParagraphs) {
            ts += `    \`${esc(p)}\`,\n`;
        }
        ts += `  ],\n`;
    }
}
ts += `};\n\n`;

ts += `export const protoevangeliumTranslations = [\n`;
const saSection = sections.find(s => s.id === 'su-sa-nga');
if (saSection && saSection.subItems) {
    for (const item of saSection.subItems) {
        ts += `  { label: \`${esc(item.label)}\`, text: \`${esc(item.text)}\` },\n`;
    }
}
ts += `];\n`;

fs.writeFileSync(path.join(__dirname, '..', 'src', 'lib', 'content.ts'), ts, 'utf-8');
console.log('Script ran successfully!');
