/*
  QAZAQSTAN O/X quiz — 15 questions in a fixed order.
  After question 15 the bonus map game starts, then the score screen.

  Fields
    type     "ox" (O / X) | "country" (Kazakhstan or Switzerland)
    q        the statement or question (Korean)
    answer   true / false for "ox"; "kz" or "ch" for "country"
    img      photo path (photo questions)
    caption  shown on the photo only after answering
    art      name of a drawn illustration from js/illustrations.js (text questions)
    fact     short line shown after answering
*/
window.QUESTIONS = [
  { type: "ox", art: "size", answer: true,
    q: "카자흐스탄은 세계에서 9번째로 큰 나라다.",
    fact: "바다가 없는 나라 중에서는 세계 1등! 한국보다 얼마나 큰지는 마지막 보너스 게임에서 직접 확인해요." },

  { type: "country", img: "assets/kolsai.jpg", answer: "kz", caption: "Kolsai Lakes, Kazakhstan",
    q: "이 호수는 어느 나라일까요?",
    fact: "스위스 같죠? 카자흐스탄 톈산산맥의 콜사이 호수예요." },

  { type: "ox", img: "assets/almaty.jpg", answer: false, caption: "Almaty, Kazakhstan",
    q: "사진 속 도시 알마티는 카자흐스탄의 수도다.",
    fact: "알마티는 카자흐스탄에서 가장 큰 도시예요. 수도는 아스타나! 도시 바로 뒤로 톈산산맥의 설산이 펼쳐져 있어요." },

  { type: "ox", art: "apple", answer: false,
    q: "사과의 고향은 미국이다.",
    fact: "사과의 고향은 카자흐스탄이에요! 카자흐어로 '알마'는 사과, '알마티'는 '사과가 많은 곳'이라는 뜻이에요." },

  { type: "country", img: "assets/switzerland-1.jpg", answer: "ch", caption: "Lauterbrunnen, Switzerland",
    q: "이 마을은 어느 나라일까요?",
    fact: "스위스의 라우터브루넨이에요. 카자흐스탄 산골 풍경과 정말 닮았죠?" },

  { type: "ox", art: "rocket", answer: true,
    q: "세계 최초의 우주인 가가린은 카자흐스탄에서 우주로 출발했다.",
    fact: "1961년, 카자흐스탄의 바이코누르 우주기지에서 출발했어요. 세계에서 가장 오래된 우주기지예요." },

  { type: "ox", img: "assets/beshbarmak.jpg", answer: true, caption: "Beshbarmak",
    q: "이 음식 '베쉬바르마크'는 '다섯 손가락'이라는 뜻이다.",
    fact: "손으로 먹던 음식이라 붙은 이름이에요. 손님이 오면 대접하는 카자흐스탄 최고의 요리예요." },

  { type: "ox", art: "friends", answer: true,
    q: "카자흐스탄에는 10만 명이 넘는 고려인이 살고 있다.",
    fact: "맞아요! 그래서 고려인식 당근 무침 '마르코프차'는 카자흐스탄 사람들도 즐겨 먹는 반찬이에요." },

  { type: "country", img: "assets/shymbulak.jpg", answer: "kz", caption: "Shymbulak, Almaty, Kazakhstan",
    q: "이 스키장은 어느 나라일까요?",
    fact: "알마티의 침블락 스키장이에요. 시내에서 차로 30~40분이면 눈 덮인 산에 도착해요." },

  { type: "ox", art: "tulip", answer: false,
    q: "튤립의 고향은 네덜란드다.",
    fact: "야생 튤립의 고향은 카자흐스탄이 있는 중앙아시아예요! 봄이면 초원이 튤립으로 물들어요." },

  { type: "country", img: "assets/kaindy.jpg", answer: "kz", caption: "Lake Kaindy, Kazakhstan",
    q: "이 호수는 어느 나라일까요?",
    fact: "카자흐스탄의 카인디 호수예요. 숲이 통째로 물에 잠겨서 나무 기둥이 호수 위로 솟아 있어요." },

  { type: "ox", art: "astronaut", answer: true,
    q: "한국 최초의 우주인 이소연도 카자흐스탄에서 우주로 출발했다.",
    fact: "2008년, 가가린과 같은 바이코누르 우주기지에서 출발했어요!" },

  { type: "country", img: "assets/switzerland-2.jpg", answer: "ch", caption: "Swiss Alps, Switzerland",
    q: "이 풍경은 어느 나라일까요?",
    fact: "스위스 알프스예요. 하지만 카자흐스탄에도 이런 호수와 설산이 정말 많아요!" },

  { type: "ox", img: "assets/astana.jpg", answer: true, caption: "Astana, Kazakhstan",
    q: "이 도시는 카자흐스탄의 수도 아스타나다.",
    fact: "맞아요! 가운데 구슬 모양 건물 '누르 알렘'은 세계에서 가장 큰 구 모양 건물 중 하나예요." },

  { type: "ox", art: "thanks", answer: true,
    q: "카자흐어로 '고마워요'는 '라흐메트(Рақмет)'다.",
    fact: "부스에서 한번 말해 보세요. 라흐메트! 이제 마지막 보너스 게임이 기다리고 있어요." }
];

/* Result titles by score */
window.RESULTS = [
  { min: 13, title: "Honorary Kazakh!", ko: "명예 카자흐인!", note: "이 정도면 카자흐스탄 사람이라고 해도 믿겠어요." },
  { min: 9, title: "Kazakhstan Enthusiast", ko: "카자흐스탄 마니아", note: "카자흐스탄을 정말 잘 알고 있네요." },
  { min: 5, title: "Kazakhstan Explorer", ko: "카자흐스탄 탐험가", note: "카자흐스탄 여행, 아주 잘하고 있어요." },
  { min: 0, title: "Curious Traveler", ko: "호기심 많은 여행자", note: "카자흐스탄 여행이 이제 막 시작됐어요." }
];
