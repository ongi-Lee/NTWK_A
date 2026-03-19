const diagramData = {
    nodes: [
        // Books
        { id: 'b_a', name: '도서 A', group: 'book', author: '작가 1', year: 1999, desc: '우주와 철학을 넘나드는 역작. 여러 다른 작품들의 철학적 뼈대가 되었습니다.' },
        { id: 'b_b', name: '도서 B', group: 'book', author: '작가 2', year: 2005, desc: '사이버펑크 세계관을 확립한 소설. 도서 A의 시간 개념을 차용했습니다.' },
        { id: 'b_c', name: '도서 C', group: 'book', author: '작가 3', year: 2010, desc: '인간의 본성을 탐구하는 심리 스릴러. 도서 A의 캐릭터를 오마주했습니다.' },
        { id: 'b_d', name: '도서 D', group: 'book', author: '작가 4', year: 2015, desc: '시간 여행을 깊이 있게 다룬 SF 걸작. 도서 A에 대한 언급이 다수 등장합니다.' },
        { id: 'b_e', name: '도서 E', group: 'book', author: '작가 5', year: 2008, desc: '도서 B의 후속작 형태를 띠며 확장된 세계를 다루는 단편집.' },
        
        // Movies
        { id: 'm_f', name: '영화 F', group: 'movie', director: '감독 X', year: 2018, desc: '도서 B를 원작으로 하여 비주얼 혁명을 일으킨 영화작품입니다.' },
        { id: 'm_g', name: '영화 G', group: 'movie', director: '감독 Y', year: 2020, desc: '도서 C를 스크린으로 옮긴 웰메이드 스릴러. 박스오피스 기록을 갱신했습니다.' },
        { id: 'm_h', name: '영화 H', group: 'movie', director: '감독 X', year: 2022, desc: '영화 F의 세계관을 잇는 오리지널 후속 영화입니다. 감독 특유의 연출이 돋보입니다.' },
        { id: 'm_i', name: '영화 I', group: 'movie', director: '감독 X', year: 2015, desc: '감독 X의 초기작품으로 강렬한 연출을 보여주는 독립 영화.' },
        { id: 'm_j', name: '영화 J', group: 'movie', director: '감독 Z', year: 2023, desc: '도서 D를 모티브로 삼아 만들어진 타임루프 액션 영화.' },
        
        // Series (Dramas, TV Shows)
        { id: 's_k', name: '시리즈 K', group: 'series', director: '감독 W', year: 2021, desc: '도서 A를 현대적으로 재해석한 웰메이드 SF 드라마 시리즈.' },
        { id: 's_l', name: '시리즈 L', group: 'series', director: '감독 Y', year: 2024, desc: '영화 G의 과거 이야기를 다루는 프리퀄 스핀오프 시리즈입니다.' },
        { id: 's_m', name: '시리즈 M', group: 'series', director: '감독 X', year: 2019, desc: '감독 X가 제작을 맡은 8부작 스릴러 드라마. 독보적인 세계관을 공유합니다.' },
        
        // Persons (Multi-roles)
        { id: 'p_1', name: '인물 1', group: 'person', desc: '세계를 창조하는 집필부터 영상 매체의 주요 역할까지 다방면으로 기여한 핵심 인물입니다.' },
        { id: 'p_2', name: '인물 2', group: 'person', desc: '기획과 연출뿐만 아니라 직접 각종 작품에서 다재다능하게 활약하는 인물입니다.' },
        { id: 'p_3', name: '인물 3', group: 'person', desc: '작품의 핵심 메시지를 연기와 각색으로 풀어내는 다재다능한 참여자입니다.' },
        { id: 'p_4', name: '인물 4', group: 'person', desc: '여러 매체를 넘나들며 유니버스의 확장에 힘쓰고 있는 인물입니다.' }
    ],
    links: [
        // Book Mentions (A -> B, C, D)
        { source: 'b_a', target: 'b_b', type: 'mention', label: '세계관 차용' },
        { source: 'b_a', target: 'b_c', type: 'mention', label: '오마주' },
        { source: 'b_a', target: 'b_d', type: 'mention', label: '개념 참조' },
        { source: 'b_b', target: 'b_e', type: 'mention', label: '스핀오프' },
        
        // Adaptations (Book -> Movie)
        { source: 'b_b', target: 'm_f', type: 'adaptation', label: '원작 바탕' },
        { source: 'b_c', target: 'm_g', type: 'adaptation', label: '원작 바탕' },
        { source: 'b_d', target: 'm_j', type: 'adaptation', label: '각색' },
        
        // Same Director (Movie <-> Movie)
        { source: 'm_f', target: 'm_h', type: 'director', label: '같은 감독 (감독 X)' },
        { source: 'm_f', target: 'm_i', type: 'director', label: '같은 감독 (감독 X)' },
        { source: 'm_h', target: 'm_i', type: 'director', label: '같은 감독 (감독 X)' },
        
        // Series Links
        { source: 'b_a', target: 's_k', type: 'adaptation', label: '드라마화' },
        { source: 'm_g', target: 's_l', type: 'mention', label: '스핀오프 스토리' },
        { source: 'm_f', target: 's_m', type: 'director', label: '세계관 공유 (감독 제작)' },
        
        // Person Links (Participation, Creation)
        { source: 'p_1', target: 'b_a', type: 'director', label: '집필' },
        { source: 'p_2', target: 'm_f', type: 'director', label: '연출' },
        { source: 'p_2', target: 'm_h', type: 'director', label: '연출' },
        { source: 'p_2', target: 'm_i', type: 'director', label: '연출' },
        { source: 'p_2', target: 's_m', type: 'director', label: '제작 및 연출' },
        { source: 'p_3', target: 'm_f', type: 'mention', label: '출연' },
        { source: 'p_3', target: 's_m', type: 'mention', label: '출연' },
        { source: 'p_4', target: 's_k', type: 'mention', label: '주연' }
    ]
};
