const Database = require("better-sqlite3");
const path = require("path");
console.log("Adding more articles (Vietnamese version)...");

const dbPath = path.join(process.cwd(), "data", "news.db");

function addMoreArticles() {
  const db = new Database(dbPath);
  
  try {
    console.log("Adding more articles (Vietnamese version)...");

    const userIds = db.prepare("SELECT id FROM users").all();
    const categoryIds = db.prepare("SELECT id FROM categories").all();

    if (userIds.length === 0 || categoryIds.length === 0) {
      console.log("⚠️ No users or categories found. Please run init script first.");
      return;
    }

    const insertArticle = db.prepare(`
      INSERT INTO articles (title, slug, short_description, content, author_id, category_id, view_count) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const insertFts = db.prepare(`
      INSERT INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
    `);

    const articles = [
      [
        "Phục hồi kinh tế vượt ngoài mong đợi",
        "phuc-hoi-kinh-te-vuot-ngoai-mong-doi",
        "Dữ liệu kinh tế mới nhất cho thấy sự phục hồi mạnh mẽ hơn so với dự kiến.",
        "Dữ liệu kinh tế mới cho thấy quá trình phục hồi kinh tế toàn cầu đang diễn ra nhanh hơn so với dự đoán ban đầu...",
        userIds[0].id,
        categoryIds[0].id,
        200
      ],
      [
        "Các tập đoàn công nghệ lớn công bố hợp tác AI",
        "tap-doan-cong-nghe-hop-tac-ai",
        "Nhiều công ty công nghệ hàng đầu đã liên kết để thúc đẩy nghiên cứu AI.",
        "Các công ty công nghệ hàng đầu đã công bố một quan hệ hợp tác mang tính đột phá nhằm đẩy nhanh quá trình nghiên cứu và phát triển trí tuệ nhân tạo...",
        userIds[0].id,
        categoryIds[0].id,
        150
      ],
      [
        "Hội nghị Thượng đỉnh khí hậu đạt được thỏa thuận lịch sử",
        "hoi-nghi-khi-hau-lich-su",
        "Các nhà lãnh đạo thế giới cam kết thực hiện mục tiêu khí hậu mới đầy tham vọng.",
        "Hội nghị thượng đỉnh khí hậu quốc tế mới nhất đã kết thúc với một thỏa thuận mang tính lịch sử...",
        userIds[0].id,
        categoryIds[0].id,
        180
      ],
      [
        "Đột phá y học mới mang lại hy vọng",
        "dot-pha-y-hoc-hy-vong",
        "Phương pháp điều trị mới cho thấy nhiều triển vọng.",
        "Các nhà nghiên cứu y học đã công bố một đột phá có thể cách mạng hóa việc điều trị cho nhiều căn bệnh vốn trước đây không thể chữa khỏi...",
        userIds[0].id,
        categoryIds[0].id,
        220
      ],
      [
        "Nhiệm vụ vũ trụ phát hiện nước trên Sao Hỏa",
        "vu-tru-phat-hien-nuoc-sao-hoa",
        "Sứ mệnh Sao Hỏa mới nhất phát hiện bằng chứng về nước lỏng.",
        "Sứ mệnh thám hiểm Sao Hỏa mới nhất của NASA đã tìm thấy bằng chứng mạnh mẽ về sự tồn tại của nước lỏng bên dưới bề mặt...",
        userIds[0].id,
        categoryIds[0].id,
        260
      ]
    ];

    let addedCount = 0;
    for (const [title, slug, description, content, authorId, categoryId, viewCount] of articles) {
      try {
        const result = insertArticle.run(title, slug, description, content, authorId, categoryId, viewCount);
        insertFts.run(title, description, content, String(result.lastInsertRowid));
        addedCount++;
        console.log(`✅ Added: ${title}`);
      } catch (error) {
        console.log(`⚠️ Skipped duplicate: ${title}`);
      }
    }

    console.log(`🎉 Successfully added ${addedCount} new articles!`);

  } catch (error) {
    console.error("❌ Error adding articles:", error);
  }
}

addMoreArticles();
