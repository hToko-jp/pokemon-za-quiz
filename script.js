const quizData = [
    {
        question: "ケロマツ（Froakie）を仲間にするための『アスレチックミッション』はどこで受けられる？",
        options: ["ワイルドゾーン3の入り口", "ローズ広場の裏路地", "ノースサイドストリート北側", "ミアレシティの中心塔", "セントラルプラザ"],
        correct: 2,
        explanation: "ノースサイドストリート北側にいる、アスレチックが得意そうな『トーベさん』からミッションを受けられます。3回クリアで仲間になります！"
    },
    {
        question: "カントー御三家（フシギダネ、ヒトカゲ、ゼニガメ）のうち1匹をもらうために必要な『図鑑登録数』は何種類以上？",
        options: ["10種類以上", "30種類以上", "50種類以上", "150種類以上", "100種類以上"],
        correct: 1,
        explanation: "図鑑登録数が30種類以上になると、メインミッション中にポケモンセンターの近くで発生するイベントでもらうことができます。"
    },
    {
        question: "ブティック（服屋）の裏にある建物の屋上に出現する、序盤で人気のレアポケモンは？",
        options: ["ピカチュウ", "イーブイ", "ラルトス", "リオル", "ケーシィ"],
        correct: 3,
        explanation: "ブティック裏の屋上にはリオルが出現します。なつき度を上げると、強力なルカリオに進化します！"
    },
    {
        question: "ワイルドゾーン1の入り口右側にある岩エリアの屋上で、必ず『色違い』が出現するポケモンは？",
        options: ["コイキング", "メリープ", "ポッポ", "ズバット", "デルビル"],
        correct: 1,
        explanation: "ワイルドゾーン1の屋上に、ピンク色の『色違いメリープ』が固定で出現します。倒さないように捕まえましょう！"
    },
    {
        question: "『レストラン・ド・フツー』の近くの屋上エリアに出現する、強力なドラゴンタイプのポケモンは？",
        options: ["タツベイ", "フカマル", "ミニリュウ", "ヌメラ", "コモルー"],
        correct: 2,
        explanation: "レストラン・ド・フツーの近くの屋上にはミニリュウが出現します。ハシゴやローリングを使って移動する必要があります。"
    },
    {
        question: "Pokémon Legends: Z-Aで、最初にパートナーとして選ぶ3匹（御三家）の組み合わせは？",
        options: ["ハリマロン・フォッコ・ケロマツ", "チコリータ・ポカブ・ワニノコ", "モクロー・ヒノアラシ・ミジュマル", "ナエトル・ヒコザル・ポッチャマ", "フシギダネ・ヒトカゲ・ゼニガメ"],
        correct: 1,
        explanation: "本作ではジョウト地方のチコリータ、ワニノコ、そしてイッシュ地方のポカブから相棒を選びます！"
    },
    {
        question: "本作の物語が、最初から最後まで全て完結して進む舞台となる街の名前は？",
        options: ["ヒウンシティ", "コトブキシティ", "ミアレシティ", "ハクタイシティ", "ルミオスタワー"],
        correct: 2,
        explanation: "本作はカロス地方のミアレシティの中だけで冒険が完結する、これまでのシリーズにはない構成になっています。"
    },
    {
        question: "ミアレシティで進行している、人とポケモンの共存を目指した計画の名前は？",
        options: ["都市再開発計画", "ミアレ・ルネサンス", "ポケモン調和プロジェクト", "カロス・フューチャー", "カロス地方の支配"],
        correct: 0,
        explanation: "「都市再開発計画」として、ミアレシティをより住みやすい街にするための物語が描かれます。"
    },
    {
        question: "ミアレシティの夜に開催される、最強のトレーナーを決める戦い（大会）の名称は？",
        options: ["ミアレカップ", "ZAロワイヤル", "アルティメット・バトル", "テラスタル・リーグ", "ミアレバトルフェス"],
        correct: 1,
        explanation: "「ZAロワイヤル」という新しいバトルモードで、最強を目指して戦います。"
    },
    {
        question: "ZAロワイヤルを主催し、ミアレシティで絶大な力を持つ謎の富豪の名前は？",
        options: ["フラダリ", "ジャカンス", "シトロン", "プラターヌ", "シカモア博士"],
        correct: 1,
        explanation: "謎の富豪「ジャカンス」が、再開発計画や大会の裏で大きな役割を果たしています。"
    },
    {
        question: "かつてのカロス地方の王であり、本作の歴史に深く関わる人物は？",
        options: ["レッド", "ダイゴ", "AZ", "ワタル", "カルネ"],
        correct: 2,
        explanation: "3000年前のカロス王「AZ」と、そのパートナーのフラエッテが物語の核心にいます。"
    },
    {
        question: "本作で復活し、物語やバトルの中心となるシステムは？",
        options: ["Zワザ", "ダイマックス", "テラスタル", "メガシンカ", "キョダイマックス"],
        correct: 3,
        explanation: "カロス地方でおなじみの「メガシンカ」が、本作の最も重要な要素として復活しています。"
    },
    {
        question: "本作の『リアルタイムバトル』において、従来のシリーズと最も異なる特徴は？",
        options: ["ポケモンが5匹までしか出せない", "トレーナー自身も自由に移動して指示を出す", "わざが1つしか使えない", "ターン制限がある", "完全に自動でバトルが進む"],
        correct: 1,
        explanation: "トレーナー自身がフィールドを移動しながら、最適なタイミングと位置で指示を出すアクション性の高いバトルです。"
    },
    {
        question: "追加DLCコンテンツの物語タイトルは何？",
        options: ["ゼロの秘宝", "メガ・ディメンション・ラッシュ", "M次元ラッシュ", "カロス・エピソード", "ルミオスプロジェクト"],
        correct: 2,
        explanation: "「M次元ラッシュ」というDLCで、さらなるメガシンカや異次元の謎が明かされます。"
    },
    {
        question: "DLCコンテンツで登場する、一時的なレベルアップ効果があるといわれるアイテムは？",
        options: ["不思議なアメ", "努力の羽", "ドーナツ", "パワービスケット", "不思議な木の実"],
        correct: 2,
        explanation: "DLCでは「ドーナツ」というアイテムが、冒険を有利に進める特殊効果を持っています。"
    },
    {
        question: "DLCで新たにメガシンカが可能になったと話題のポケモン（一例）は？",
        options: ["ライチュウ", "マリルリ", "サンダース", "カピゴン", "メガピカチュウ"],
        correct: 0,
        explanation: "メガライチュウ（X/Y）など、新たなメガシンカの姿が追加されています。"
    },
    {
        question: "特定のメガストーンやアイテムを交換できる場所として有名な会社は？",
        options: ["シルフカンパニー", "デボンコーポレーション", "クエーサー社", "エーテル財団", "ミアレ出版"],
        correct: 2,
        explanation: "ミアレシティにある「クエーサー社」で、冒険に役立つ多くのアイテムが取引されています。"
    },
    {
        question: "サイドミッションにおいて、主人公が助手を務めることになる事務所は？",
        options: ["ポケモン救助隊", "ミアレ警察署", "探偵事務所", "何でも屋", "ポケモンセンター"],
        correct: 2,
        explanation: "探偵事務所の助手として、街の様々な事件や依頼を解決していくことになります。"
    },
    {
        question: "ミアレシティ内に点在する、野生のポケモンが生息・出現するエリアの総称は？",
        options: ["サファリゾーン", "ワイルドゾーン", "自然公園", "テラリウムドーム", "バトルエリア"],
        correct: 1,
        explanation: "都市の中に「ワイルドゾーン」があり、そこで様々な野生ポケモンを捕まえることができます。"
    },
    {
        question: "本作の物語で攻略対象となる、特別な脅威を纏った状態のポケモンの呼び名は？",
        options: ["ヌシポケモン", "パラドックスポケモン", "暴走メガポケモン", "テラスタルポケモン", "キョダイマックスポケモン"],
        correct: 2,
        explanation: "理性を失い強力な力を振るう「暴走メガポケモン」との戦いが、本作の大きな壁となります。"
    }
];

class QuizGame {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.quizStarted = false;
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        // Elements
        this.screens = {
            start: document.getElementById('start-screen'),
            quiz: document.getElementById('quiz-screen'),
            result: document.getElementById('result-screen')
        };
        this.questionText = document.getElementById('question-text');
        this.optionsGrid = document.getElementById('options-grid');
        this.progressBar = document.getElementById('progress-bar');
        this.questionNumber = document.getElementById('question-number');
        this.scoreDisplay = document.getElementById('score-display');
        this.feedbackArea = document.getElementById('feedback-area');
        this.feedbackText = document.getElementById('feedback-text');
        this.nextBtn = document.getElementById('next-btn');

        this.init();
    }

    init() {
        document.getElementById('start-btn').onclick = () => this.start();
        document.getElementById('restart-btn').onclick = () => this.restart();
        this.nextBtn.onclick = () => this.nextQuestion();
    }

    start() {
        this.currentQuestion = 0;
        this.score = 0;
        this.switchScreen('quiz');
        this.loadQuestion();
    }

    loadQuestion() {
        const data = quizData[this.currentQuestion];
        this.questionText.textContent = data.question;
        this.questionNumber.textContent = `Question ${this.currentQuestion + 1}/${quizData.length}`;
        this.scoreDisplay.textContent = `Score: ${this.score}`;
        this.progressBar.style.width = `${((this.currentQuestion) / quizData.length) * 100}%`;

        // Clear and Generate Options
        this.optionsGrid.innerHTML = '';
        data.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => this.handleAnswer(idx);
            this.optionsGrid.appendChild(btn);
        });

        this.feedbackArea.classList.add('hidden');
    }

    handleAnswer(selectedIndex) {
        const data = quizData[this.currentQuestion];
        const buttons = this.optionsGrid.querySelectorAll('.option-btn');

        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);

        if (selectedIndex === data.correct) {
            this.score += 20;
            buttons[selectedIndex].classList.add('correct');
            this.playCorrectSound(); // Ping-Pong!
            this.feedbackText.innerHTML = `<strong>✨ せいかい！ ✨</strong><br>${data.explanation}`;
        } else {
            buttons[selectedIndex].classList.add('wrong');
            buttons[data.correct].classList.add('correct');
            this.playWrongSound(); // Buzzer!
            this.feedbackText.innerHTML = `<strong>ざんねん...</strong><br>${data.explanation}`;
        }

        this.feedbackArea.classList.remove('hidden');
    }

    nextQuestion() {
        this.currentQuestion++;
        if (this.currentQuestion < quizData.length) {
            this.loadQuestion();
        } else {
            this.showResult();
        }
    }

    showResult() {
        this.switchScreen('result');
        document.getElementById('final-score').textContent = this.score;

        const rankLabel = document.getElementById('rank-label');
        if (this.score === 100) {
            rankLabel.textContent = "レジェンド・トレーナー";
            document.getElementById('perfect-msg').classList.remove('hidden');
        } else if (this.score >= 60) {
            rankLabel.textContent = "ベテラン・トレーナー";
        } else {
            rankLabel.textContent = "ビギナー・トレーナー";
        }
    }

    restart() {
        document.getElementById('perfect-msg').classList.add('hidden');
        this.start();
    }

    switchScreen(name) {
        Object.values(this.screens).forEach(s => s.classList.remove('active'));
        this.screens[name].classList.add('active');
    }

    playCorrectSound() {
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
        const now = this.audioCtx.currentTime;

        const playNote = (freq, startTime, duration) => {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, startTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + duration);

            gain.gain.setValueAtTime(0.2, startTime);
            gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            osc.start(startTime);
            osc.stop(startTime + duration);
        };

        // Ping-Pong!
        playNote(880, now, 0.4);
        playNote(659.25, now + 0.2, 0.4);
        playNote(880, now + 0.5, 0.4);
        playNote(659.25, now + 0.7, 0.4);
    }

    playWrongSound() {
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume();
        const now = this.audioCtx.currentTime;

        const playBuzzer = (startTime) => {
            const osc1 = this.audioCtx.createOscillator();
            const osc2 = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();

            osc1.type = 'sawtooth';
            osc1.frequency.setValueAtTime(100, startTime);
            osc2.type = 'sawtooth';
            osc2.frequency.setValueAtTime(103, startTime); // Slight detune for "buzzy" effect

            gain.gain.setValueAtTime(0.1, startTime);
            gain.gain.linearRampToValueAtTime(0.1, startTime + 0.5);
            gain.gain.linearRampToValueAtTime(0, startTime + 0.6);

            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.audioCtx.destination);

            osc1.start(startTime);
            osc2.start(startTime);
            osc1.stop(startTime + 0.6);
            osc2.stop(startTime + 0.6);
        };

        // Boo-Boo! (Longer Buzzer)
        playBuzzer(now);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new QuizGame();
});
