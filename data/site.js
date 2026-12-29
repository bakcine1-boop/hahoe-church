/* 하회교회 홈페이지에서 자주 바꾸는 내용은 모두 이 파일에 있습니다.
   따옴표 안의 글자만 고치고 저장하면 모든 페이지에 함께 반영됩니다. */

window.SITE = {

  /* 시안 표시. true인 동안 주소 끝에 ?check를 붙여 열면 교회 확인이 필요한 곳이
     노랗게 보입니다. 보통 방문객에게는 보이지 않습니다. 확인이 끝나면 false로 바꾸세요. */
  draft: true,

  /* 교회 전화번호. 비워 두면 화면에 나오지 않습니다. 예) '054-000-0000' */
  phone: '',

  /* 예배 시간 (교회 마당 안내판 기준)
     days: 0 주일, 1 월, 2 화, 3 수, 4 목, 5 금, 6 토
     winter: 겨울철 시간이 다르면 적습니다.
     note: '예배 안내' 페이지에만 나오는 한 줄 안내입니다. noteEn은 영어판에 나옵니다. */
  worship: [
    { name: '주일예배',          en: 'Sunday Worship',               days: [0], time: '11:00' },
    { name: '주일 세대통합예배', en: 'Sunday Service for All Generations', days: [0], time: '13:30' },
    { name: '수요예배',          en: 'Wednesday Service',            days: [3], time: '19:30', winter: '19:00',
      note: '하회마을에서 나가는 막차는 저녁 7시 10분입니다.', noteEn: 'The last bus leaves the village at 7:10 p.m.' },
    { name: '새벽기도회',        en: 'Daily Dawn Prayer',            days: [0, 1, 2, 3, 4, 5, 6], time: '05:00',
      note: '첫 버스보다 이른 시각입니다.', noteEn: 'This is before the first bus reaches the village.' }
  ],

  /* 특별 예배. 성탄절, 송구영신예배, 부활절처럼 날짜가 정해진 예배를 적으면 첫 화면과
     예배 안내에 먼저 나오고, 지나면 저절로 사라집니다.
     예) { name: '성탄절 감사예배', en: 'Christmas Service', date: '2027-12-25', time: '11:00' } */
  special: [],

  /* 겨울철 시간을 쓰는 달 (확인 필요) */
  winterMonths: [11, 12, 1, 2],

  /* 종소리 녹음 파일. 실제 하회교회 종을 녹음해 audio 폴더에 넣고 이름을 적으면
     '종소리 듣기' 단추가 나타납니다. 예) 'audio/bell.m4a' */
  bell: '',

  /* 첫 화면 아래 소식. 위에 적은 것부터 나옵니다.
     en 부분은 영어판에 나오는 글입니다. en을 빼면 그 소식은 영어판에 나오지 않습니다. */
  news: [
    {
      date: '2026년 10월 9일, 18일',
      title: '하회~ 가을에 물들다',
      text: '쏘나레 앙상블과 하회교회가 함께 연 작은 음악회입니다. 9일에는 종탑 아래 마당에서 들었고, 18일에는 비가 와서 예배당으로 자리를 옮겼습니다. 100여 년 전 선교사가 남긴 안동과 하회마을 사진도 함께 전시했습니다.',
      img: 'img/now-concert-yard.webp',
      alt: '감나무가 선 교회 마당, 초가 정자 앞에서 노래하는 성악가들',
      en: {
        date: 'October 9 and 18, 2026',
        title: 'Autumn concerts at the church',
        text: 'We held two small concerts with the Sonare Ensemble. The first was in the churchyard beneath the bell tower. On the 18th, rain moved us into the chapel. Photographs of Andong and Hahoe left by missionaries more than a century ago were on display as well.',
        alt: 'Singers performing in the churchyard in front of a thatched pavilion, beside a persimmon tree'
      }
    },
    {
      date: '2022년 3월 24일',
      title: '한국기독교사적 제42호 지정 기념예식',
      text: '대한예수교장로회 총회가 하회교회를 한국기독교사적 제42호로 지정했습니다.',
      img: 'img/now-stone.webp',
      alt: '하회교회 이름이 새겨진 마당의 돌비',
      en: {
        date: 'March 24, 2022',
        title: 'Named Korean Christian Historic Site No. 42',
        text: 'The General Assembly of the Presbyterian Church of Korea designated Hahoe Church as Korean Christian Historic Site No. 42.',
        alt: 'The stone in the churchyard carved with the name of Hahoe Church'
      }
    }
  ]
};
