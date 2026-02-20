// Portfolio Data
const imagePaths = {
    profile: {
        real: 'img/profile/fotodiri.jpeg',
        illustration: 'img/profile/illustration.'
    },
};

const portfolioData = {
    digitalArt: [
        {
            id: 1,
            title: "Strawberry Cake",
            description: "A vibrant and detailed digital illustration of a strawberry cake.",
            image: "img/gambar/food/f4.png",
            category: "food"
        },
        {
            id: 2,
            title: "Fantasy World",
            description: "Imaginary  painting with magical elements and vibrant colors.",
            image: "img/gambar/character/c4.jpeg",
            category: "character"
        },
        {
            id: 3,
            title: "Violet Elegance",
            description: "Moody portrait with soft lighting and bold gaze.",
            image: "img/gambar/portrait/p2.png",
            category: "portrait"
        },
        {
            id: 4,
            title: "Abstract Digital Art",
            description: "Experimental abstract pieces exploring color theory and composition.",
            image: "img/gambar/character/c2.png",
            category: "character"
        },
        {
            id: 5,
            title: "Quiet Confidence",
            description: "Warm-toned portrait with subtle expression.",
            image: "img/gambar/portrait/p3.png",
            category: "portrait"
        },
        {
            id: 6,
            title: "Makima from Chainsaw Man",
            description: "Detailed portrait of Makima from Chainsaw Man with dynamic lighting.",
            image: "img/gambar/portrait/p4.png",
            category: "portrait"
        },
                {
            id: 7,
            title: "Playing with Balloons",
            description: "A detailed digital illustration of a child playing with colorful balloons.",
            image: "img/gambar/character/c1.png",
            category: "character"
        },
        {
            id: 8,
            title: "Sushi Platter",
            description: "A detailed digital illustration of a sushi platter with vibrant colors.",
            image: "img/gambar/food/f1.jpeg",
            category: "food"
        },
        {
            id: 9,
            title: "Gojo Satoru from Jujutsu Kaisen",
            description: "Detailed portrait of Gojo Satoru from Jujutsu Kaisen with dynamic lighting.",
            image: "img/gambar/portrait/p5.png",
            category: "portrait"
        },
                {
            id: 10,
            title: "Silent Presence",
            description: "Calm portrait with cool-toned shading.",
            image: "img/gambar/portrait/p6.png",
            category: "portrait"
        },
        {
            id: 11,
            title: "Rain and Umbrella",
            description: "Sheltering under a leaf umbrella in a rainy fantasy world.",
            image: "img/gambar/character/c3.png",
            category: "character"
        },
        {
            id: 12,
            title: "Midnight Muse",
            description: "Soft realism with delicate detail.",
            image: "img/gambar/portrait/p7.png",
            category: "portrait"
        },
        {
            id: 13,
            title: "Coffee & Tea Set",
            description: "A detailed digital illustration of a coffee and tea set with realistic textures.",
            image: "img/gambar/food/f2.jpeg",
            category: "food"
        },
        {
            id: 14,
            title: "Captured Identity",
            description: "Stylized portrait with structured framing.",
            image: "img/gambar/portrait/p8.png",
            category: "portrait"
        },
        {
            id: 15,
            title: "Breakfast Spread",
            description: "A detailed digital illustration of a breakfast spread with vibrant colors.",
            image: "img/gambar/food/f3.png",
            category: "food"
        },
                {
            id: 16,
            title: "Tanghulu Delight",
            description: "A detailed digital illustration of a tanghulu (candied hawthorn) with vibrant colors.",
            image: "img/gambar/food/f6.jpeg",
            category: "food"
        },
        {
            id: 17,
            title: "Suho from True Beauty",
            description: "Clean semi-anime portrait with soft depth.",
            image: "img/gambar/portrait/p9.png",
            category: "portrait"
        },
        {
            id: 18,
            title: "Lilac Whisper",
            description: "Detailed close-up emphasizing eye expression.",
            image: "img/gambar/portrait/p10.png",
            category: "portrait"
        },
        {id: 19,
            title: "Bread & Pastry Collection",
            description: "A detailed digital illustration of a bread and pastry collection with vibrant colors.",
            image: "img/gambar/food/f5.png",
            category: "food"
        },
        {
            id: 20,
            title: "Duality",
            description: "Soft fantasy portrait with contrasting eyes.",
            image: "img/gambar/portrait/p1.png",
            category: "portrait"
        },
        {
            id: 21,
            title: "Two Cats",
            description: "A detailed digital illustration of two cats and person in a cozy setting.",
            image: "img/gambar/character/c5.png",
            category: "character"
        },
    ],
    
    graphicDesign: [
        {
            id: 1,
            title: "Teknologi Hijau Infographic",
            description: "Inovasi untuk Masa Depan yang Berkelanjutan",
            image: "img/design/poster/p1.jpg",
            category: "infographic",
            tags: ["Data Visualization", "Infographic"],
        },
        {
            id: 2,
            title: "Sayembara Logo Sistem Informasi",
            description: "Winner of logo design for a Information System Major competition.",
            image: "img/design/logo/l1.png",
            category: "logo",
            tags: ["Brand Identity"],
        },
        {
            id: 3,
            title: "Wisuda Feeds Design",
            description: "Cheers to new beginnings! 🎓",
            image: "img/design/feeds/f1unmul.png",
            category: "feeds",
            tags: ["Social Media", "Branding"],
        },
        {
            id: 4,
            title: "Yudistira Logo Design",
            description: "Clean modern logo concept. Symbolizing our team’s commitment and spirit in the Bakti BCA Community Empowerment Program.",
            image: "img/design/logo/l2.png",
            category: "logo",
            tags: ["Brand Identity"],
        },
        {
            id: 5,
            title: "Generasi Cerdas Digital Infographic",
            description: "Modern infographic about digital generation.",
            image: "img/design/poster/p2.png",
            category: "infographic",
            tags: ["Data Visualization", "Digital Literacy"],
        },
        {
            id: 6,
            title: "Korpri",
            description: "Happy Indonesian Civil Servants Corps (Korpri) Day.",
            image: "img/design/feeds/f2unmul.png",
            category: "feeds",
            tags: ["Social Media"],
        },
        {
            id: 7,
            title: "Ujian",
            description: "Stay calm and do your best. You’ll do great!",
            image: "img/design/feeds/f3unmul.png",
            category: "feeds",
            tags: ["Social Media", "Branding"],
        },
        {
            id: 8,
            title: "UMKM Logo Design – Aneka Kue Dapur KD",
            description: "esigned a brand logo for “Aneka Kue Dapur KD” as part of the Bakti BCA Scholarship Community Empowerment Project, focusing on visual identity and brand recognition.",
            image: "img/design/logo/l3.png",
            category: "logo",
            tags: ["Brand Identity"],
        },
        {
            id: 9,
            title: "UMKM Logo Design – Darma Rezky Ketupat",
            description: "Designed a brand logo for “Darma Rezky Ketupat” as part of the Bakti BCA Scholarship Community Empowerment Project, focusing on visual identity and brand recognition.",
            image: "img/design/logo/l4.png",
            category: "logo",
            tags: ["Brand Identity"],
        },
        {
            id: 10,
            title: "The educational conditions of students with disabilities",
            description: "Every student deserves equal access to education. Let’s build inclusive environments that support students with disabilities to learn, grow, and succeed.",
            image: "img/design/feeds/f4bem.png",
            category: "feeds",
            tags: ["Social Media", "Education"],
        },
        {
            id: 11,
            title: "Student Alliance Protest",
            description: "A collective movement where organizations unite to voice shared concerns and demand change.",
            image: "img/design/feeds/f5bem.png",
            category: "feeds",
            tags: ["Social Media", "Education"],
        },
        {
            id: 12,
            title: "Joint Action Movement",
            description: "A joint initiative formed by multiple groups working together toward a common goal.",
            image: "img/design/feeds/f6bem.png",
            category: "feeds",
            tags: ["Social Media", "Education"],
        },
    ],
    
    achievements: {
        "2026": [
            {
                id: 1,
                title: "Asah Dicoding",
                description: "Completed Training in Front-End & Back-End Development with AI",
                image: "img/pencapaian/2026.1.jpg",
                category: "IT",
                icon: "fas fa-award"
            }
        ],
        "2025": [
            {
                id: 2,
                title: "Community Empowerment Project",
                description: "Community Empowerment Bakti BCA Scholarship Program",
                image: "img/pencapaian/2025.1.jpg",
                category: "Community",
                icon: "fas fa-award"
            }
        ],
        "2024": [
            {
                id: 3,
                title: "Publication & Documentation Team",
                description: "Handled event documentation, media coverage, and publication materials for the 5th General Assembly of Sistem Inforsa.",
                image: "img/pencapaian/2024.1.jpg",
                category: "Organization",
                icon: "fas fa-award"
            },
            {
                id: 4,
                title: "Workshop Committee – Graphic Design for Social Media",
                description: "Served as a committee member for the “Graphic Design for Social Media” workshop organized by BEM KM Universitas Mulawarman. Supported event preparation, coordination, and execution to ensure a well-organized two-day workshop.",
                image: "img/pencapaian/2024.2.png",
                category: "Organization",
                icon: "fas fa-award"
            },
            {
                id: 5,
                title: "1st Place Winner – INSEVENT 2024 Infographics Poster Competition",
                description: "Awarded 1st Place in the ISFENT 2024 Infographics Poster Competition under the theme “Future Technology: Harmony of Innovation and Culture.” Designed and developed a visually compelling infographic that effectively integrated technological innovation with cultural perspectives.",
                image: "img/pencapaian/2024.3.jpg",
                category: "Design",
                icon: "fas fa-trophy"
            },
            {
                id: 6,
                title: "Participant – Life Skills Training: Content Creator Program",
                description: "Participated in a life skills training program focused on coordination, synchronization, and youth entrepreneurship development, organized by the Department of Tourism of East Kalimantan Province",
                image: "img/pencapaian/2024.4.jpg",
                category: "Skills Development",
                icon: "fas fa-award"
            }
        ],
        "2023": [
            {
                id: 4,
                title: "2nd Place Winner – INSVENT 2023 Infographics Poster Competition",
                description: "Awarded 2nd Place in the INSVENT 2023 Infographics Poster Competition under the theme “Euphoria of Technological Innovation and Culture (Echoture).” Developed a creative visual concept that highlighted the synergy between technology advancement and cultural expression.",
                image: "img/pencapaian/2023.1.jpg",
                category: "Design",
                icon: "fas fa-trophy"
            }
        ]
    }
};

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { portfolioData, imagePaths };
}