// Mock Data for Grants (介護事業特化・詳細情報追加)
const grantsData = [
  {
    id: 1,
    title: '両立支援等助成金（柔軟な働き方選択支援コース）',
    industry: 'all',
    purpose: 'worklife',
    amount: '約30万円〜',
    desc: '働き続けながら子育てを行う労働者の雇用継続を図るため、育児休業の取得・職場復帰を支援する取り組みを行った事業主を支援します。',
    tag: '育児休業',
    difficulty: '★★☆☆☆',
    prep: '育児休業規程の整備等（約1〜2カ月）',
    target: '雇用保険適用事業所',
    payout: '育休復帰・就労継続後、約3〜4カ月'
  },
  {
    id: 2,
    title: '両立支援等助成金（介護離職防止支援コース）',
    industry: 'all',
    purpose: 'worklife',
    amount: '約30万円〜',
    desc: '介護に直面した労働者の雇用継続を図るため、仕事と介護の両立支援制度を導入し、実際に利用させた事業主を支援します。',
    tag: '介護休業',
    difficulty: '★★☆☆☆',
    prep: '介護休業規程の整備等（約1〜2カ月）',
    target: '雇用保険適用事業所',
    payout: '制度利用・復帰後、約3〜4カ月'
  },
  {
    id: 3,
    title: 'キャリアアップ助成金（賃金規定改定コース）',
    industry: 'all',
    purpose: 'improvement',
    amount: '1事業所最大600万円等',
    desc: '有期雇用労働者等の基本給の賃金規定等を増額改定し、昇給させた事業主に対して助成します。処遇改善につながります。',
    tag: '処遇改善',
    difficulty: '★★★☆☆',
    prep: '就業規則等の改定・届出（約2〜3カ月）',
    target: '有期雇用労働者を雇用している事業所',
    payout: '賃金引上げ・6ヵ月経過後、約2〜3カ月'
  },
  {
    id: 4,
    title: '介護テクノロジー導入支援金',
    industry: 'all',
    purpose: 'it_tool',
    amount: '最大250万円',
    desc: '介護記録ソフトやシフト管理システム等のITツール導入を支援する補助金です。業務効率化や現場の負担軽減に活用できます。',
    tag: 'IT導入',
    difficulty: '★★★★☆',
    prep: 'ツールの選定、gBizID取得等（約1〜2カ月）',
    target: '中小企業・小規模事業所',
    payout: '事業完了・実績報告後、約1〜2カ月'
  },
  {
    id: 5,
    title: '業務改善助成金',
    industry: 'all',
    purpose: 'equipment',
    amount: '最大600万円',
    desc: '事業場内最低賃金を引き上げ、生産性向上に資する設備投資等（介護用品のリフト導入、特殊浴槽等）を行う中小企業を支援します。',
    tag: '設備投資',
    difficulty: '★★★☆☆',
    prep: '賃金引上げ計画・見積もり取得（約1〜2カ月）',
    target: '事業場内最低賃金と地域別の差が50円以内',
    payout: '事業完了・実績報告後、約2カ月'
  },
  {
    id: 6,
    title: '人材開発支援助成金（事業展開等リスキリング支援コース）',
    industry: 'facility',
    purpose: 'equipment',
    amount: '上限150万円',
    desc: '介護労働者の身体的負担を軽減するため、新たに介護福祉機器（介護用リフトや移乗支援機器など）を導入・運用する事業主を支援します。',
    tag: '環境整備',
    difficulty: '★★★★☆',
    prep: '導入計画書の作成と認定（約2〜3カ月）',
    target: '介護保険法に基づくサービス等を行う事業主',
    payout: '機器導入・運用後、約3〜4カ月'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grantResults = document.getElementById('grant-results');
  const searchBtn = document.getElementById('search-btn');
  const industrySelect = document.getElementById('industry');
  const purposeSelect = document.getElementById('purpose');
  const keywordInput = document.getElementById('keyword');

  // 初期表示
  renderGrants(grantsData);

  // 検索ボタンイベント
  searchBtn.addEventListener('click', () => {
    const industry = industrySelect.value;
    const purpose = purposeSelect.value;
    const keyword = keywordInput.value.toLowerCase();

    // フィルター処理
    const filtered = grantsData.filter(grant => {
      const matchIndustry = industry === '' || grant.industry === 'all' || grant.industry === industry;
      const matchPurpose = purpose === '' || grant.purpose === purpose;
      const matchKeyword = keyword === '' ||
        grant.title.toLowerCase().includes(keyword) ||
        grant.desc.toLowerCase().includes(keyword) ||
        grant.tag.toLowerCase().includes(keyword) ||
        grant.target.toLowerCase().includes(keyword) ||
        grant.prep.toLowerCase().includes(keyword);

      return matchIndustry && matchPurpose && matchKeyword;
    });

    renderGrants(filtered);
  });

  // レンダリング関数
  function renderGrants(grants) {
    grantResults.innerHTML = '';

    if (grants.length === 0) {
      grantResults.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: var(--color-text-muted);">条件に一致する助成金が見つかりませんでした。</p>';
      return;
    }

    grants.forEach(grant => {
      const card = document.createElement('div');
      card.className = 'grant-card';
      card.innerHTML = `
        <div class="grant-meta">
          <span class="grant-tag">${grant.tag}</span>
          <span class="grant-amount">${grant.amount}</span>
        </div>
        <h3 class="grant-title">${grant.title}</h3>
        <p class="grant-desc">${grant.desc}</p>
        
        <!-- 新規: 詳細情報エリア -->
        <div class="grant-details">
          <div class="detail-item">
            <span class="detail-label">難易度</span>
            <span class="detail-value diff-stars">${grant.difficulty}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">準備</span>
            <span class="detail-value">${grant.prep}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">対象</span>
            <span class="detail-value">${grant.target}</span>
          </div>
          <div class="detail-item">
            <span class="detail-label">支給時期</span>
            <span class="detail-value">${grant.payout}</span>
          </div>
        </div>

        <button class="btn btn-outline" style="width: 100%;">詳細を見る</button>
      `;
      grantResults.appendChild(card);
    });
  }
});
