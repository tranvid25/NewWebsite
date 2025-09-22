const Database = require("better-sqlite3")
const path = require("path")

const dbPath = path.join(process.cwd(), "data", "news.db")

function seedSampleData() {
  const db = new Database(dbPath)
  
  try {
    // Add more sample users
    const insertUser = db.prepare(`
      INSERT OR IGNORE INTO users (email, password, display_name, is_publisher) VALUES (?, ?, ?, ?)
    `)
    
    const users = [
      ["reporter@example.com", "password123", "Tech Reporter", true],
      ["journalist@example.com", "password123", "Business Journalist", true],
      ["writer@example.com", "password123", "Sports Writer", true],
      ["reader@example.com", "password123", "Regular Reader", false]
    ]
    
    users.forEach(([email, password, display_name, is_publisher]) => {
      insertUser.run(email, password, display_name, is_publisher)
    })
    
    // Get user IDs
    const userIds = db.prepare("SELECT id FROM users").all()
    const categoryIds = db.prepare("SELECT id FROM categories").all()
    
    // Add more sample articles
    const insertArticle = db.prepare(`
      INSERT OR IGNORE INTO articles (title, slug, short_description, content, author_id, category_id, view_count) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `)
    
    const sampleArticles = [
      [
        "Artificial Intelligence Revolutionizes Healthcare",
        "ai-revolutionizes-healthcare",
        "New AI technologies are transforming medical diagnosis and treatment.",
        "Artificial Intelligence is making unprecedented strides in healthcare, revolutionizing how we diagnose diseases, develop treatments, and improve patient outcomes. From machine learning algorithms that can detect cancer in medical images to AI-powered drug discovery platforms, the healthcare industry is experiencing a technological renaissance.\n\nRecent studies show that AI systems can now identify certain types of cancer with accuracy rates exceeding 95%, often outperforming human radiologists. These systems analyze thousands of medical images in seconds, identifying patterns and anomalies that might be missed by the human eye.\n\nThe implications are profound. Early detection means earlier treatment, which significantly improves patient survival rates. AI is also accelerating drug development, reducing the time from initial research to market from years to months in some cases.\n\nHowever, challenges remain. Data privacy, algorithmic bias, and the need for human oversight are critical considerations as we integrate these powerful tools into healthcare systems worldwide.",
        userIds[1].id,
        categoryIds[0].id, // Technology
        234
      ],
      [
        "Global Markets Show Strong Recovery",
        "global-markets-strong-recovery",
        "Stock markets worldwide demonstrate resilience amid economic challenges.",
        "Global financial markets have demonstrated remarkable resilience in the face of ongoing economic uncertainties, with major indices showing strong recovery patterns. The Dow Jones Industrial Average, S&P 500, and NASDAQ have all posted significant gains this quarter, signaling renewed investor confidence.\n\nAnalysts attribute this recovery to several key factors: improved corporate earnings, stabilizing inflation rates, and positive economic indicators from major economies. Technology stocks, in particular, have led the charge, with companies in artificial intelligence, renewable energy, and biotechnology sectors showing exceptional performance.\n\nEmerging markets are also showing signs of recovery, with Asian markets leading the way. China's manufacturing sector has shown unexpected strength, while India's technology sector continues to attract significant foreign investment.\n\nThe Federal Reserve's recent policy decisions have also contributed to market stability. By maintaining a balanced approach to interest rates while providing clear communication about future policy directions, central banks have helped reduce market volatility.\n\nLooking ahead, experts remain cautiously optimistic. While challenges such as geopolitical tensions and supply chain disruptions persist, the fundamental strength of global economies suggests continued growth potential.",
        userIds[2].id,
        categoryIds[1].id, // Business
        189
      ],
      [
        "Olympic Games Break New Records",
        "olympic-games-break-records",
        "Athletes set unprecedented records at the latest Olympic competition.",
        "The latest Olympic Games have concluded with athletes setting an unprecedented number of world records, demonstrating the incredible evolution of human athletic performance. Over 50 world records were broken across various disciplines, showcasing the perfect combination of human dedication, scientific training methods, and technological innovation.\n\nSwimming events saw particularly remarkable achievements, with multiple athletes breaking records that had stood for over a decade. The new training techniques, including advanced biomechanical analysis and personalized nutrition programs, have clearly made a significant impact.\n\nTrack and field events also witnessed historic moments, with sprinters achieving times that were once considered impossible. The integration of technology in training, from high-speed cameras analyzing running form to wearable devices monitoring physiological responses, has revolutionized how athletes prepare for competition.\n\nBeyond individual achievements, the Games also highlighted the importance of mental health in sports. Several athletes spoke openly about their struggles with pressure and anxiety, leading to important conversations about athlete welfare and support systems.\n\nThe Paralympic Games that followed were equally inspiring, with para-athletes achieving extraordinary feats that challenge our understanding of human potential. These competitions serve as powerful reminders of the importance of inclusion and accessibility in sports.\n\nAs we look toward future competitions, these Games have set new standards for athletic excellence while also emphasizing the holistic approach needed to support athletes at the highest levels of competition.",
        userIds[3].id,
        categoryIds[2].id, // Sports
        156
      ],
      [
        "Breakthrough in Quantum Computing",
        "quantum-computing-breakthrough",
        "Scientists achieve quantum supremacy milestone in computational power.",
        "A major breakthrough in quantum computing has been achieved by researchers at leading technology companies, marking a significant milestone in the quest for quantum supremacy. The new quantum processor has demonstrated the ability to solve complex problems that would take classical computers thousands of years to complete.\n\nThe achievement represents years of research and development in quantum mechanics, error correction, and quantum algorithm design. The processor uses superconducting qubits cooled to near absolute zero, creating the stable quantum states necessary for reliable computation.\n\nThis breakthrough has immediate implications for several fields. Cryptography, for instance, will need to evolve as quantum computers could potentially break current encryption methods. However, the same technology also enables quantum encryption methods that are theoretically unbreakable.\n\nDrug discovery and materials science are other areas that stand to benefit enormously. Quantum computers can simulate molecular interactions at the quantum level, potentially accelerating the development of new medicines and materials with unprecedented properties.\n\nFinancial modeling and optimization problems in logistics and supply chain management could also see revolutionary improvements. Complex scenarios that currently require approximations could be solved exactly, leading to more efficient and cost-effective solutions.\n\nThe road ahead involves scaling up these systems while maintaining quantum coherence and reducing error rates. Researchers are optimistic that practical quantum computers for commercial use could become available within the next decade, transforming industries and opening new possibilities for scientific discovery.",
        userIds[1].id,
        categoryIds[0].id, // Technology
        298
      ],
      [
        "Climate Change Solutions Gain Momentum",
        "climate-change-solutions-momentum",
        "International cooperation accelerates implementation of climate solutions.",
        "Global efforts to address climate change have gained unprecedented momentum, with countries around the world accelerating their implementation of renewable energy solutions and carbon reduction strategies. The latest international climate summit resulted in new commitments that could significantly impact global emissions trajectories.\n\nSolar and wind energy installations have reached record levels, with costs continuing to fall dramatically. In many regions, renewable energy is now cheaper than fossil fuels, making the transition economically attractive even without considering environmental benefits.\n\nElectric vehicle adoption is accelerating faster than predicted, with major automakers announcing ambitious timelines for phasing out internal combustion engines. Battery technology improvements have extended vehicle ranges while reducing charging times, addressing key consumer concerns.\n\nCarbon capture and storage technologies are also advancing rapidly, with several large-scale projects demonstrating the feasibility of removing carbon dioxide directly from the atmosphere. These technologies could play a crucial role in achieving net-zero emissions.\n\nInternational cooperation has been strengthened through new funding mechanisms and technology transfer agreements. Developing countries are receiving increased support for their renewable energy transitions, ensuring that climate action is truly global.\n\nCorporate commitments have also reached new heights, with major companies setting science-based targets for emissions reduction and investing heavily in sustainable technologies. Supply chain transparency and carbon accounting have become standard business practices.\n\nThe challenge now is maintaining this momentum while ensuring that the transition is just and equitable. Workers in fossil fuel industries need support for retraining and job placement, while communities dependent on traditional energy sources require assistance in developing new economic opportunities.",
        userIds[2].id,
        categoryIds[4].id, // Science
        267
      ]
    ]
    
    sampleArticles.forEach(([title, slug, description, content, authorId, categoryId, viewCount]) => {
      const result = insertArticle.run(title, slug, description, content, authorId, categoryId, viewCount)
      
      // Add to FTS index
      const insertFts = db.prepare(`
        INSERT OR IGNORE INTO articles_fts (title, short_description, content, article_id) VALUES (?, ?, ?, ?)
      `)
      insertFts.run(title, description, content, String(result.lastInsertRowid))
    })
    
    console.log("Sample data seeded successfully!")
    console.log(`Added ${sampleArticles.length} new articles`)
    
  } catch (error) {
    console.error("Error seeding data:", error)
  } finally {
    db.close()
  }
}

seedSampleData()
