export interface SectionInfo {
  id: string;
  index: number;
  label: string;
  title: string;
  range: string;
  pages: string;
  firstLesson: number;
  guideImage: string;
  summary: string;
}

export interface Lesson {
  num: number;
  sectionId: string;
  sectionIndex: number;
  title: string;
  summary: string;
  tip: string;
  imageUrl: string;
  leftPage: number;
  rightPage: number;
}

export const COVER_HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDKNawrRQ7fBXSrw3WcZ3jkKS0262ZJjRbDbOkOpg7Kj0tRLk0TM9bBruBOoiQYEDO_l7hdgi4ydJOvKS0KqJRj43JSBPlnYM5wPcSbEZbQKCdXOjELU40lNENT2MNy8o0gIu59Bdt14DBKWvCVT2IyMxiAISAiMppKfIPLWzQojzWoVz4nRMCoA8g_-nJGqJ1UrsrsXbRlUDPncxlU26KofPClHB1A-75Y4Xe7b-AQSkHkIGW6FA';

export const SECTIONS: SectionInfo[] = [
  {
    id: 'Basics',
    index: 1,
    label: '01 · Basics',
    title: 'Basics',
    range: 'Lessons 1–4',
    pages: 'pp. 4–11',
    firstLesson: 1,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA2UwBOR3kopZe7cAaxIARENlYIdyCoB71sE1jdXoR4EB7P7gzIXKUA0isNS2XC5PkBVV94jZYygBTc2ym0KyL8v8hBc0udCzbtB7kCjxsydy0DQu-NELBH7BWSXHdT0c2-l1EOIPSoLNg3dkNwUmmi-0tDBCUbmYGTk2GjyAecFHNrrub43d0w1VmTQiOaLi9expk3U4nNULjecBy0QtDE9-65FrrJf0x967m8uJCwNkYjj-cKp9Bcnkq29sk',
    summary: 'Tools, line weight, head construction & proportions',
  },
  {
    id: 'Faces',
    index: 2,
    label: '02 · Faces',
    title: 'Faces',
    range: 'Lessons 5–14',
    pages: 'pp. 12–31',
    firstLesson: 5,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA2UwBOR3kopZe7cAaxIARENlYIdyCoB71sE1jdXoR4EB7P7gzIXKUA0isNS2XC5PkBVV94jZYygBTc2ym0KyL8v8hBc0udCzbtB7kCjxsydy0DQu-NELBH7BWSXHdT0c2-l1EOIPSoLNg3dkNwUmmi-0tDBCUbmYGTk2GjyAecFHNrrub43d0w1VmTQiOaLi9expk3U4nNULjecBy0QtDE9-65FrrJf0x967m8uJCwNkYjj-cKp9Bcnkq29sk',
    summary: 'Front, 3/4 & profile views; girl, boy, kid & adult',
  },
  {
    id: 'Eyes',
    index: 3,
    label: '03 · Eyes',
    title: 'Eyes',
    range: 'Lessons 15–22',
    pages: 'pp. 32–47',
    firstLesson: 15,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBRdJO6w9eb1jZJ_IGWyGwd2ZgoxDA-DxGHT3jnm_A0jymoyihUedfWHEdiAn2ZmvftXYb4J57v41AMz-pjtH9cYiGYZRU9nXOVx-L_4k3YmI7x80RR0Jlisx2HmpVStpPg4w5OjEPb-d6kpayYWABT7Hw6DB7_ysfUiVccEt7zXOrSL8td7Bd3HXZ2KN0qDAI2WssKoxEKJ038kSmMLBizR9Mj6Yo9LIlP2Y1wR79T60c986NGPFfDYlJA0qD1pw',
    summary: 'Sparkly, hero, sleepy, cool, kid, villain & teary',
  },
  {
    id: 'Expressions',
    index: 4,
    label: '04 · Expressions',
    title: 'Expressions',
    range: 'Lessons 23–30',
    pages: 'pp. 48–63',
    firstLesson: 23,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDPS8swDf25Zv8FBqD_VSwLmCbsxd2EpGjj_PrKTguA_61H0ASlJiaXTb72WEUiZ3dgxmIyGjrE2m8QD1Qn6zPHuWTS6_qUGHWMZ9ENORKOasGo2B9IDNwesNFrRtuPXuWWtBOzycsVQvb4mmJ23oiasEZ169vz9Fvvi42ON5mXiiZIULNVR13yZ9JSpoCct6FE8AHx9o6mf-I3FO6_1vT_fJ7-0_t1KMU60uzDGuy-Nioyuj9JvKCugCIPGib7-JGCjhg',
    summary: 'Happy, angry, sad, shocked, blushing, smug, crying & determined',
  },
  {
    id: 'Hairstyles',
    index: 5,
    label: '05 · Hairstyles',
    title: 'Hairstyles',
    range: 'Lessons 31–38',
    pages: 'pp. 64–79',
    firstLesson: 31,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrA2UwBOR3kopZe7cAaxIARENlYIdyCoB71sE1jdXoR4EB7P7gzIXKUA0isNS2XC5PkBVV94jZYygBTc2ym0KyL8v8hBc0udCzbtB7kCjxsydy0DQu-NELBH7BWSXHdT0c2-l1EOIPSoLNg3dkNwUmmi-0tDBCUbmYGTk2GjyAecFHNrrub43d0w1VmTQiOaLi9expk3U4nNULjecBy0QtDE9-65FrrJf0x967m8uJCwNkYjj-cKp9Bcnkq29sk',
    summary: 'Spiky, bob, long straight, twin tails, ponytail, shaggy, wavy & buns',
  },
  {
    id: 'Chibi characters',
    index: 6,
    label: '06 · Chibi Characters',
    title: 'Chibi characters',
    range: 'Lessons 39–46',
    pages: 'pp. 80–95',
    firstLesson: 39,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrAjKxFLps5NEX13VNz6ZTbd9Wdwo8dGijGCen3PJNBC-KV4PS8GANakzphJ-1xBXfIi_mifnU9JDY6UZ-ra5q1tTyv-6MEZoSG1bPMpJr4O-ctaJVTCfI1KH97pRLHwmkjST7SXu8Fminvf7iSQw2tK6OMplAFy8rXZqd8PDuoispIqFL0hkKzFdDDrIrGA1ySmP1cTp9uqf9ZcAgyez-Zur25XpdE85goeSenkGHxLHi9IBwTHrlnMZ4nQZxZ4RLTpA3pd',
    summary: '2-head proportions, girl, boy, cat, hoodie, wizard & ninja',
  },
  {
    id: 'Bodies & poses',
    index: 7,
    label: '07 · Bodies & Poses',
    title: 'Bodies & poses',
    range: 'Lessons 47–54',
    pages: 'pp. 96–111',
    firstLesson: 47,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDLrozItsDPgqzOr_qHo945fh9Naglx_fUXfKCkrcnkKHr04eH8QOAszzVudG9bF-jPh-aeW89pMimI_vrDupCNy7LQAZPU1lp-Kd7yi8ob9VNQF6JvGC9U8ysK8d9rUv_Oqde5d1EX41rEtR-mb6V5R7Wh5rXPmZ61JI7SQPnS8XLOjIY82kkWLd9t3kLeI72jCbPExP-C6uHkhDzGLO2Hm_B8A91sqK1snqsCGjzfrRKutGMA4XS3oJeEPqRAwlTWQf4',
    summary: '7-head proportions, standing, walking, running, jumping & fighting',
  },
  {
    id: 'Hands',
    index: 8,
    label: '08 · Hands',
    title: 'Hands',
    range: 'Lessons 55–58',
    pages: 'pp. 112–119',
    firstLesson: 55,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrDqVUX4IFxuP21deEF0BeFiqd8s08ARPZBVqTCF3a4A7Gwh9kqH_CD-0Ny3VwoNg9HvCZOSqPyYMObPp7gjNDm_rOUzD25-QeHefUufKizjF5FWbtcAB2KIg8dsf2aRvh88F0VzwqrLQfZcCdFYW_M4UHgln6_bGOw5m4Mrli7BRkGiCe5niiFSyVPP5_3MYpqXNLQjdEXTbW9eUMptbzM2qwj21WfNbP_U90uAhO-nH0Ok_jma1eKcCFPAJg',
    summary: 'Open hand, fist, pointing & peace sign',
  },
  {
    id: 'Comic toolkit',
    index: 9,
    label: '09 · Comic Toolkit',
    title: 'Comic toolkit',
    range: 'Lessons 59–64',
    pages: 'pp. 120–131',
    firstLesson: 59,
    guideImage:
      'https://lh3.googleusercontent.com/aida/ALJJyrBjAcVVMmU_okGYhGM1nODTwJ_6PGxjTR5j9Ut9hGvytgtSTADUv9c1b_mZXOlRe7wKk3d8qhYmU0KtcERKyS1VEAIFwHKMkocfKS7ec0V6CyxJhW_W16AocKcEo4nOcvEWcUaSXCNXBBjn83Ct6ReohEdFmGLiLE8AgrVH0-9886bBpUhZy3odhqzjjoBS0nfjnBKSzEAXtdAZttM_5vSwJf923bTze5jkWAdftbgZnHQkFFLVdoAzm-T-YEkw8VJNfQ',
    summary: 'Speech bubbles, speed lines, effects, symbols, panels & 4-panel strip',
  },
];

const IMAGES: Record<number, string> = {
  1: 'https://lh3.googleusercontent.com/aida/ALJJyrC9x_7Tiaz9sRfoCZ7in6Qqk4k4dkyYqzVOg4rYN0jTn3KeYmyH8EyNbiYX5XeCrZRTjkdkFrVsPCbL6B1x0rfxWzPjPcnmYdNPwxuGxSEplok9NF5uK0TnSO7VdawNr6UYyoDWEC29BzRrgvLYR-uWR2EQJtRlxwRFtxuUbjyC10TmYau-LDIji6gGOiXpdNl2KZYH3sC4d1ak8Z_dVfIzeVNHeQxp9yFSyT_BznJEfR2c8aqf4Osh',
  2: 'https://lh3.googleusercontent.com/aida/ALJJyrCQxY_pEoKXcqgS1oMv4WpAwlu-SbBfsqI5laE4szuROgaKZ_DEo7cDO8TPS-vD4gHcPVWq7jw5Xze5-HU2e2HaET-qeNGyp5QevuY2lYhhJQBEp3Y8Lr0u3zfRL8b7ShURZK9XFoJcauuGenqgR17a4L8ct-SfanggsgmsBo9a-1vy2YWy-1UU3rdvDyT33JAIZYEqSbQMLRYU0xrdwQR3tnaKpZDGRBzm6-8SKltciDofNkrtkROp9tuBhyzV',
  3: 'https://lh3.googleusercontent.com/aida/ALJJyrA2UwBOR3kopZe7cAaxIARENlYIdyCoB71sE1jdXoR4EB7P7gzIXKUA0isNS2XC5PkBVV94jZYygBTc2ym0KyL8v8hBc0udCzbtB7kCjxsydy0DQu-NELBH7BWSXHdT0c2-l1EOIPSoLNg3dkNwUmmi-0tDBCUbmYGTk2GjyAecFHNrrub43d0w1VmTQiOaLi9expk3U4nNULjecBy0QtDE9-65FrrJf0x967m8uJCwNkYjj-cKp9Bcnkq29sk',
  4: 'https://lh3.googleusercontent.com/aida/ALJJyrDPS8swDf25Zv8FBqD_VSwLmCbsxd2EpGjj_PrKTguA_61H0ASlJiaXTb72WEUiZ3dgxmIyGjrE2m8QD1Qn6zPHuWTS6_qUGHWMZ9ENORKOasGo2B9IDNwesNFrRtuPXuWWtBOzycsVQvb4mmJ23oiasEZ169vz9Fvvi42ON5mXiiZIULNVR13yZ9JSpoCct6FE8AHx9o6mf-I3FO6_1vT_fJ7-0_t1KMU60uzDGuy-Nioyuj9JvKCugCIPGib7-JGCjhg',
  5: 'https://lh3.googleusercontent.com/aida/ALJJyrD_Fl2Rp17r9bMumsR72ClV_nFknK4ZFmEYUwRSQe-s37ATxWHPaUegAijkEE9DEFkl7rv2D3tvZ98KAOgpyBYJDt94WFfb9HQL2g1HrBiSukeLzR7S3mie9748TKAiMPaz2WuvzH-3zd5hLV8tfUD1rDc0Pg50OjxRh5GWY8Mt2mbxz9uBR_WZ7zmabl0UprmwA6d92OVsQlTnxy8_7-PvGNJOboSZNX4yJcnv_hDAkoYhIeiMXfsWPMM-Un4',
  6: 'https://lh3.googleusercontent.com/aida/ALJJyrA88o4rvAoi1rCAnTxUGE8DxkqQMWalfPIx2Ecn3Z8AAF5K5NPfyfCBflqCcRql5HTWFJdOwGD5ZYx7tgYFRzEU6ePWUOEAzjbdeaYH1vqRW7ox2m5e5a6jtzcagPIiRWHvaOMN0Cx7Z2q43JCOmRIzt_JL_V0KShR6MtvFibXzT9DlbImYJPkiskv6vkMCI91ulNdHfOyYGmSNPDl2qBy_lfbl8Q5RCV41dxdMRh1Ery647PTgPK1cnAgVoUyuPhhd1C_aRQ',
  7: 'https://lh3.googleusercontent.com/aida/ALJJyrCr8wFjoKaEU5pmZwEza2lZnRENYIgp46xR6JhSYtKZXLS92gyYMKdJCB3FZBpqt0IvZks7q6__xiFFiJblzL4nTFcrTHqbmPKeZT0HmEDGJMjPaZR9-mlFz0HLJ_dYcKaEfnxgRb09wD1GXDUuVG7_WFlatAaKXyXqg_YlMzdaJLbcNbEvRd8sFb5ya_nV3jRcmECHOcOzLFpJRnMU_jAv5bdm6hObGI0dMUT7W2EO4D0ITOTmEDuUUWBx-bFXVA',
  8: 'https://lh3.googleusercontent.com/aida/ALJJyrCN9HAkTwp7dSONyA9RRYaegClCJ_uToRnc3qnBsu6SBQnd4kkrt9z6SeVtGIm9crRFSAhm9K__CelXWWXs3yHUh2d5m0Op4SfVKN77li24tzHRhOq6ew90Cm49qVarG7I4_gXktqNDhHZGwGWd6QGwUvR6nKMPRFHw4gvESkMFnmTPT4v4ajFOUMug2iE65BSOhMUBE2MYqECn3Wl6csavkbj3gWe_mAa365qLRAaMkrrLhxxTDQWZZP59Dg',
  9: 'https://lh3.googleusercontent.com/aida/ALJJyrCz4i39Kpm2AnnwpXwsIxYpY8c2VO1gXHFcaJl0YPht5aCFty-Ab9XjNK7TrwtOiIXHzFJlkNllK6Ceq6DKtLAHKN_FkEdc5ChnZR7xpfIHMJ_uyV8MR76AblRmKvyr0955v4UHH3hnLPKZNdSEeJhNvijSQ7iGUpHZ4D5zCiIRVpHhfu_-jNGpxEEoB8eamIb7p1hupGHQeHpIHrS3246amEwaLJVje4gxWGsmQPx1Tmrxd_jTRQlrUD76qUzZPqc8QrCq',
  10: 'https://lh3.googleusercontent.com/aida/ALJJyrBl_YtwIlHbOQEcCe8C-fhySYEh8c9NC0hAOMTIAsI3MGakybK-s7I5YCVNdW2mxqaMYMjGMJrEj3SsDCA3-xzvyq4rnkv6ApTqRcw-MSjjaBD7H9ZHPyvYWPviZN6coa2aNUG9FC3vETjuPs_ZsQ4WuTe1A5Wcfp55AHb9B6TGMpjxtQBGRLHjojRJz9G_vZfm3l1gxvFwxOZLziuBic3QjsvbXLkdtID6j2bQ0t0Q5LPYHeVeTBA7PU5aEHs',
  11: 'https://lh3.googleusercontent.com/aida/ALJJyrCeRWkQ_lXHfQYTk83D9rNKqHR4pfubyiZvyB_7_BRFJYdlgkiYgQuDtC1L8cEotDwGzewm_fCdXWQRvvGY4-LspQhyXPvazpT45fgVo4ElfwwK1klWWhruPqWfyO8SsscSKswhd0Cgpsvshs1lrAay1c4aOABQl9XMHvYflJOdXi950-ux639NpqDR4lXynn1dyj-E6vBKVYVZvNO6CFh3NBkpk6tFPd2q_96Ytw0oJPMy6FI2YGwzrq94',
  12: 'https://lh3.googleusercontent.com/aida/ALJJyrAKcxsSkwBUrczhaIA9duQppMD3VdXBjEoGp-QNxEGHb8BNafRg53nYZhfgj37QMH2KzEobZMK6sfn8zSUB8j53Sc_WQqZBuOhO5PxqCMNI19iSesSpLxUJfR7VnLiY_LnO7rx7nuBdqoYjx5vTziKbtU8Fo0zyEwJ6naaZsFXBYrOpuBYTxYeeLqko3eZOMhZsOI3cP_BSCTw6TiuJ3VJkdcb1nRgzy84WLSACSSi0QieOfP6413vf8TSwdfgNRb0Z5Ze2',
  13: 'https://lh3.googleusercontent.com/aida/ALJJyrAJI3AXKq0A5fjYK0c_e7aBZ-6rCQ79nt8Nb0AcxQF5NFjqP-AHvS53V5rLpqGzkS3XmE_JV-OlKHP3ikKeMZTpkjfaKIKPZsp_kRyWqHdNvxTu_WwiEFqMVbhaV3xlCr5tbRHtKH0yv_d-AKywf0tzosmFSWLeWpvnMDfRuzOCDkGbtTIaN-o727XsfVy4sMDBQ4lr_EcsBFoSL4V-a9H_rhswIazOCUMxrl0X1uOtdnh_dx14q6eOhFvGKVFFAccOqFgT',
  14: 'https://lh3.googleusercontent.com/aida/ALJJyrB_ZjMIgZywybnhyZmRGR4XFm_X_eqQELabBrlqpTJzOF1Ry2rs_cvhQAHkszpmi4Dqn_v2aElZOSfaCbfCFHZ_yAg802GzG8hduqwdgPbgN3vDIRZOvAtc4dBGRNKGRmGR_3y-t80ju7H9H7KdkmeIFAv3G_wI6HO3idEm7i5XhCTSDu5tYwz7SqHDtsqrwtmeRNJqxDYEiUXcNGIBeSIPqvg7VBjZIr031PvIlDuIwrzEU_GR6GrapzbzCaAypQhJaA',
  15: 'https://lh3.googleusercontent.com/aida/ALJJyrBRdJO6w9eb1jZJ_IGWyGwd2ZgoxDA-DxGHT3jnm_A0jymoyihUedfWHEdiAn2ZmvftXYb4J57v41AMz-pjtH9cYiGYZRU9nXOVx-L_4k3YmI7x80RR0Jlisx2HmpVStpPg4w5OjEPb-d6kpayYWABT7Hw6DB7_ysfUiVccEt7zXOrSL8td7Bd3HXZ2KN0qDAI2WssKoxEKJ038kSmMLBizR9Mj6Yo9LIlP2Y1wR79T60c986NGPFfDYlJA0qD1pw',
  16: 'https://lh3.googleusercontent.com/aida/ALJJyrDVIPls3lMZnEgFcoR8sTHHb7l-RFSX253lE08icSdmqlw3x-fkoGqGSc17fXyf_mLj2snN-hZqwVwFmFtVhEMJjDcADAAbyZ8MwzA4cX6u84zTkc_anKE-BFwb5iCdsOxeqi1U3UrVenkM8b55TaGr_vrZio6eS36DhXYdUZf7-j5WOnzKTVROJvqvU2NHXoSOxJz0apCAky3j5AXIqKEpUtAn1m6hmENzF5W-g11Qg6xIa4l5Jw3bnwJ1faqJjGTgMg',
  17: 'https://lh3.googleusercontent.com/aida/ALJJyrDShYmuuvYSMophmy42_A3XUh-NtgyFK1b8Wr8AfcEfEFusMOaLycOk62l4etwVz2YEnV1JKepZASB17IWqQvQLe-oeiHCBxwbFeSaC3lyW0DuO6Ts7-Z5QEL0Yeh1TPYzxB4X6uO-B87hPbLZlWG02IgAmT6m0YBFL20eWqj3NH1P7EJhqCqP9AEgwWeC3iMp_0kSgLe_up2c3ByGd88KNZ98HXPFbWOMb_JtLO7Iis0lQLJju4SQFkdtNUDve',
  18: 'https://lh3.googleusercontent.com/aida/ALJJyrC7g25ZtctzsCVHypDwlM10pAtIxBmzoMK97G80_4R_aqlt5CfljvURfEQ-5UIJewUW68ko4VN_Xcg-rx62foyB5vHtIfaWjh1GJccKtJqAP62rD6RZdlMjCgemEbBGDFyzWq3k1J9etHMuKUsesbVRoit8Ys5O0f9cCy63nmF8K6EUI6NdOP0zlgUCgCmmgg8c1OAWsS9v_8DRXmov433E5rbUZh65vyZzAGlkYe1ovFgLRo0rWHGF6PUKapZjgjsVuQ',
  19: 'https://lh3.googleusercontent.com/aida/ALJJyrA4BONG7dOUUAom_nKk4u3RHkfHZQ83LluRSW9LYA3vCZti7mq5bSbYjZwLfklSU_vuEI3-20BXA2vkcf-ixKMLQHhRjurUtWo2P7XeJLcRRAheJHQGNJhHzXVlzWrj4qHm4uGxYu7F5_UGAOE_65NGMnl1bc0h6-t6k3neQNSKCLhlpnahepFmCrdf4skOAWsJkuZjvZLixCFqnpOkMTqx2ZyL-uFzf2E2X3_jJ8tbE7X3bZ7dsDvMR6rY3ATb6fo',
  20: 'https://lh3.googleusercontent.com/aida/ALJJyrCHlXc1J3SS0pAqG3ZdZS1MNwfshGdbm90-9eyMrTRz8RT_9bTESIqNNRzF88QJvc2OyGT5323MuVF7AWKL4vsu15OY5RtoCG7yqPLMUr11UpNsbVR04ck86hiqnq4wFHWO1f2IrPkppUmOCCBf3x8NvjPDSoSZkMTdTUJKKSJrtEXuLrN49V-P7WnftFXtFSYC5pAfJ6BoyKR9SAPDXi9uUS6JrmQa9RYmtAmKqwlzaizi6gnoQCvRQDx48Oih',
  21: 'https://lh3.googleusercontent.com/aida/ALJJyrBnFaXpgTnu3vonhtaCSCVj3XoSxum0sF6tTJdhfnt4KSTcAjW-3R0gA6GwE93k0pwEimxyp_4QSNYRSjuOHR8U9JZaldS3PqFUmws0FRK0qDN0_eCwCmDA-v-3gkAytRrUQqzrGGlUscvFIJJEZiNEQM6VJ6tx5BecPgpu6PCIIN4wHaUQGWgIhDWLmkeyNXgnlMrkfo3XE9JbrriwMs9N32HZL7cor-brAUNn6I5uzo04jaScTP5knUECi-vjiv8b6VHV',
  22: 'https://lh3.googleusercontent.com/aida/ALJJyrAqFav-4bbFhmTGfAECkpX2RrW0ee2rRJNOlO8k8dsRgPvmVLt1GvSQIwiGodRup_RpcupAYvJvvcd8tpGcwgRhyNpiQE_XcQ94LMPWLzoLN3ag7Xh6r0UElK78cwjFzOwe7_Xqjx8OSVwUpy8rmc3Z4UT5wrB1TvyFO_TyGZbvIQZu2-mLhMDz5MH_5ZeVXktLetvZGjAjiZrQOpn1kYzrM7UDmUFarjgzg9SCYxAx58xWH1fZHIsbP_j8hqY',
  23: 'https://lh3.googleusercontent.com/aida/ALJJyrBnfbTEZ7a_wJ0tnpa5u5lM1rHmOI-31KuJFrrOEhK6EdIfC3NTYbnqcgHaR9DvL94aiDiBCNU921BhV2plrQ8ifwDAaREM_nD7lYSsS1c0YAOw5PMxTllqdchy6ZIQLLUjKuqWrkn5mh1i95mLOrU4tLKCoNpCTI5HONWQtH4Fr5Uw4tMWjyj5NZGw-FAKzzUHJz2pYLqT6oT7E9ddxCFwhDxyK3BEj4bKf8B8sZbw0VBtYJBux_PzyZhTJTy4Vb5TMk4',
  24: 'https://lh3.googleusercontent.com/aida/ALJJyrA8x_3HHyL_M58-zw2m4W92ejYITSAJNJsUOR4kAXRKEFtflt72rTIiq6D96qwGnIyRPiLKxsumcwosf983ceqiAJZr13WUT4qbvjO205AC-7r0bqQ8iBO6E3wnXuKo-hYWbN7PyqeYr33I6wyAigv6E6ppZo9-BB6S9TTpa42ZQ54N9DoByaAHE9Ibpv2hCk6aMShFj_JaKR6aJHwrRWJl6UcgvMnF3fLg3EdjXM_s_wUQio6lCXmR',
  25: 'https://lh3.googleusercontent.com/aida/ALJJyrALKXRI0N5TB7bnneMQ2OE0rrWVstT37pSBvK7Wy8drFlNDaSOmGXQ04mzoOI1Q8RFJj03VuFa6VD0ckiBIJEaaFfjyRyg8lSOfIdiCn5PKUgSBwKvnufbRD5uBydf-riNdz0ZJtWFDSnCnyV2OPCTnnfvWgiI520rIINjPTtEk5z1ylBl5e3zFWu4c73AYrW11SBbi7fDNv6tGg_JYb9prr1-DGy2TWQcMeUKjim_FEtm-YaZX',
  26: 'https://lh3.googleusercontent.com/aida/ALJJyrCgAosh7-5uXE6scdm4uYjdySXXbteSYn80zPtwjKJ0tmAre-IFuOPi5EuY_6YJKvxeJYCs73_jrRVsxM1Lkfjf5J1vD9W7-7KAHCGXqtYT0jafeeL4ZFz0_Ikr6vICnluQa9B0P2UgSNWQq--3INUl48cpzVgTeUU1p4KhlbkmEs9qUZioY64TJ6jw-3z_1I0ht9MOFjbsMCUhDQUyegeLO10s513FFNm-Y3fm4wjBsWLqZ8w-pkizIDk',
  27: 'https://lh3.googleusercontent.com/aida/ALJJyrDXcLlsinh_GdK4Q8NTrvQ1Iuxj6GU2TYVKeAUN7rrCp9S1GPsvCBv4WdwE8AwnuErPdq_6vGfEITLw8UFtGw5DfLYuMgeCeJVQ8tdp4CAtjXbuShfYJFgIjnqWUCtYTAwm5aGZV4I244Km6WZyiAqNNh9W5hK9q8PCE-FuTqSbNfqsYRHJkl_jCxdPuBy93a-t3H6EChVk-UZfxz7FgRH2Ot4Z3VmJh0OGKYDVgnep1jLslkuUtbraau9A',
  28: 'https://lh3.googleusercontent.com/aida/ALJJyrDvHUnuaG4YPMFaSxRwnVcPGEJi4I1LLz2jQi3pnMCzJT1Opm42pKPAEk_P7WeD0EPOp3YCuy2Uog4eqDvMJtIhqGkYAxQvX9bj8M-xZwWwrK2zL5CrQr4gGueLWlArg5s-fRoRPyyNZhffM7FTQDB6JFU2qoC8ZGOhBtV_A4Xl0EZ4DpZkOrIURCBjKCBx1WH20XpzblrBW-II3euKCD4QmaNSsXJUrnbA4JFjTm2jSqPPrsR-SA',
  29: 'https://lh3.googleusercontent.com/aida/ALJJyrDJgmSdTr4tqmL1oVjuxDshWc_bwJDidSA7-EDZ3iz0onzSshZD_oBDTPR0iqY5LkzNxIYi4cIORO40dMeHf4EdTNSIviF3wGSo6ELOdCoOHMVaN55EiN2h26qJw2az_uON5HerH_n1kZ43Nv9y1G8vmhTcRJMCdCHVi68PhwPcgYqbC8C0nTW-5QUnSPJv_RgdnEFJu8z029gGSXixDzRZBvCYwIklFGSBtYzgjph8sP8kWmPVkSXo',
  30: 'https://lh3.googleusercontent.com/aida/ALJJyrCol5su8ewcI3XbPRvzA_gCYMn--Zo_TP-_VBaWFWkHoGo_La5-gS1Y3Sh_xOmW0r5_XmFSVjNh0khZZeeqPPKjs-eXooQOARbg3BWjbOau8n94KbmC4Ej1d6oNITwCPzWdlEx0CDfG6mIIDLbbhLmmrF-5QbZ9ULkfv8Ic8vD-XZ6mHAlAGg5493OLAdJVWlqWEcj_pp186Jn9sO12HhdYdpSkw-G7iQ5amSh_0ju6Vum7BdZ54l5_yGskiY8',
  31: 'https://lh3.googleusercontent.com/aida/ALJJyrB4gE1xX2rW1eC32lv73IZzdLGrTOArpAU0DnPtNpm7lnFwdbKA8ZpozB3ndMZUJQhpLXfDm2sLoS2m-oitTwCQ6pf6A1wIbusySYGpcji72ig4aXkNSbMQ6w74rHN5nA5LwddCyjAaKP5DD3uQsFJoOtN1JH6lqLnEjwcxUIsCppfRNbu7KXftLAAjANf3qKtDD0PdB3HXM4qA3316tO0_7iOqcfmUzDjP31dgrgDpd_HRJLzXAFAkNAbyxbe-0KYe3qU',
  32: 'https://lh3.googleusercontent.com/aida/ALJJyrD58wlRwJo3yLiMKjEvQSvhQ3Nuk126xDDKiOeW8cWbXiRZlt9KXwvzjdsKJayeZfoB4U9G2mG5MhWG8XRwADcyQ9xRaTNvBHMeVg0Ed_6XEEEezxk12DGqQhTcecxr2nc3U6MrWM-NLPu73xNpJqGmIVFwVv3ekubmGcgbEdqxsxHs1uq0qsnDzg69b3OVesL1kLEJdddIBwgD8E1qVRLGP2UGOk6ngwOL9W41R-r2RtAF-GmEsUbNz2aK',
  33: 'https://lh3.googleusercontent.com/aida/ALJJyrCGhmyKNwJLyb3XVgY8m59q5hd7x1mh5yIHPrwBkuLEbavp97wAohIP6fRZ2xZGo79GeZhuvadTK4Rt6SjL-vPMVHmwShwIxRv4COYqNvRriSlsQrlT6ZPpKT9RBwaP9-aB9lkKxtTOoY33FiwSKjy68uUFqZSYJbu-IXjNbUccKdxfZIJkIJJfGB39_avu6hV5x9urpfX9KOIRIMoGJC2dbHmEQJsCExat7W-7Wez6CP3MUGdbXnnI8p5AYe1-FRM',
  34: 'https://lh3.googleusercontent.com/aida/ALJJyrDkRJgElQpV2qrm_cbnfUowqXFuRNVSW1y_Dbeii9saqxu4iW9VPVHN-1XP2j1YZfXB8tzADHA-bvm-xlumlRPNUwAydEvy442gQiB8aZ2gqz3oPeZwg5TvwPfwnIQS0eQcyhJb2ZHK6IMMtvFP5Ubp99Zl-Cu4H4dovfvZlT_wyvaTDhPG20srz8as6nQub3sH3c8QIzf-z7qZDHM4TZyBnTzr3DO6zQEx33iY6YN1gqSQnSFJlK41mPevxg',
  35: 'https://lh3.googleusercontent.com/aida/ALJJyrCNylwMmW4w3LDNPH4jmkubVHDNr9dVpiOZBBALQnROtZTsNamA6HCzVHCu0p971a8BRCeL5H63mrYMsv3KxTHrcS1g4ZsG9B9dAOiz3TPR68wzgJPE72YwL-_R1sSelVrYsB-unD8DkRcQwTRcOqO-4j13xjgSWnyUdeCnBk60ouVQG4pFSoW2Zx67mzv1e4STWw3hIOfpzdJ1l9IrbTkmU2hoOeRF_wgbbSS3siYznZAKa9eWEYgtBHHxmLYkMNY',
  36: 'https://lh3.googleusercontent.com/aida/ALJJyrAm3aJa2G3ZWMDibU17JBXak7Coi42PH_tiRNTIHSHdQ2XNhLYTleBo4yYZj528TPnqWrq8SX8y9jga1Ymb5bZURCNXZcrd67KqlDbpT19RyDlEbxzcKTrx37djjx0mVNtdxl2XHXfnjMy00SD35FJS7KHhfcr0-4chjV-SNMAIQvqMKmvyDr17gSxm1gMJTt_Tdchp4YeYOiEG8gSD7-MI-MVEYJ0SbEop_zeTRxwIwmjYCEJuMOpuDOKnF9jogQ',
  37: 'https://lh3.googleusercontent.com/aida/ALJJyrCW3cRjFSLx_tTT-uGcYFsU3_N7XBqFiofc4_NFwWwI7bJCaQPu5Whys9ZRWtcEo69xAO1KbXwyYRHypQ_orb6xvoQrsfopFlx_ql-O6vRQaXqSj1Jno44Y2ARf2loYuVjLTD3fKF3r_KQ7Y4qwSwk_XnbKxGlManQp1xFFdB9TNrkPGQGKVvPb544P2AjQVWKYk8LXKJjyFmOM16xgWQGg6o8rp2C-9XatCpEfWB_7PeIsUbL7i36fjjAoRg',
  38: 'https://lh3.googleusercontent.com/aida/ALJJyrCUyp6-YRO0ikohswp3Bc0ilU_kgZH-kftwm_DuhiKiaFC6e5xR4Vh2d4mv-qA1qf_QWljt1M0-_V8ArDIK3Zdfj2D2ESRyV3JSNOlrCtQpXQGnD9FPftFdOewoUr5QQBYSCAQJanu__3_LkNUu4tL13UXYTeRATlI_wmZ_zuQnWjzZfMk1XRb7IaA6jQviLlOUhCaStbhvWdsVSpo3Ezb6N8FC6jAa9ZpmaOnLFpYKFffPFqPo_6CGFI6iamlV',
  39: 'https://lh3.googleusercontent.com/aida/ALJJyrAjKxFLps5NEX13VNz6ZTbd9Wdwo8dGijGCen3PJNBC-KV4PS8GANakzphJ-1xBXfIi_mifnU9JDY6UZ-ra5q1tTyv-6MEZoSG1bPMpJr4O-ctaJVTCfI1KH97pRLHwmkjST7SXu8Fminvf7iSQw2tK6OMplAFy8rXZqd8PDuoispIqFL0hkKzFdDDrIrGA1ySmP1cTp9uqf9ZcAgyez-Zur25XpdE85goeSenkGHxLHi9IBwTHrlnMZ4nQZxZ4RLTpA3pd',
  40: 'https://lh3.googleusercontent.com/aida/ALJJyrBr579pW1_h8qKcvOItrzWzQBbVr_ihzByL78xXP6cI2OpuSK1NQV4wyMlktomqjf_epWeRxDV8xbRUh3cUBrKwj4s4IR8uxjefTdn1Y8VrkqteW1QqLayO0XX-25AeFNU422g-rGeEZYMuUb6cwt_xYwEiSuuOa0GI0GQNvdSTj4e8HUW5jgBTTCfw9AhjSwM4Znt6o9uulltBpdqCaISudSbA4wr6HRv8J5p6KwCoa-eFa0f0HIgAWuKi9gI',
  41: 'https://lh3.googleusercontent.com/aida/ALJJyrCjgf7fnX2dgTGmjxY16si0wO1cM1VmD2LCWyBDplWbj1ufbtLOwS7KbJX60SX7jU56gDfnSUJrbPI3ASE1s5cHUUJiDC4kHnVmXmD5PMT9xXlYRRzNpE9nlKa-RIod-41Xg1Pe32vgdVHGBlkb0gjR-zEPIgBX7ATaj8BhnZBHcxmhaRJzLW_e1Xx_6v3q96fj8MSycyxLOtpMCTxvGtPa1M82rATgDTEftjUHDqpYu2TRCm-NtyRjkORo',
  42: 'https://lh3.googleusercontent.com/aida/ALJJyrC8XIEL-NGxRYrNiuKc1jVpRfV7RTzwcsp3GgpbQIjrZQog7ClxbdUJM_GJ1MghxyzDkSnIN6sydIfOapl9-ny5duo0Z7XMuYh0lW5mgcH5WAVsIha8oFrAirSPyVtorxGrE0hQ-_yH-f7WexViR4gsiRfqkvTPqbHPg6uVHRx7AQArAELo9t-Ie8W4czY5EY6DazlQhJTVUUXYEzRr3YblRiwXqrMBVWAYLBYpWJai6tc5SGiEYjzqYpg2ag',
  43: 'https://lh3.googleusercontent.com/aida/ALJJyrCgjYwejN6vf5JeH8r1ueWNxNDmSf5q3TXE5i8cnVT83YZRlp9C4g0AVNOXER60KqVV1m3OUWRt3gThsmZy3KeaI3vO9T0TklejavvhGk_wshB1PtWWX_a8ZZh_pCSuZN93p6Uvrb71lgBKeCXjUGxr1-SXYFE7X2oFAZuoMTJtb9hiN1p4NUYCWDlxrnFayBMVKo89jY-Go2KdweqMUDPxvucsz61b_EmOAMceVdw4enR3kRewbwFEbVnVKqUrpptUh3h-',
  44: 'https://lh3.googleusercontent.com/aida/ALJJyrBKCxUufmOWXvcfYSn8fmrGdm7wl4QuKS5G8B3ePUfBic0kl0fyuEHGYEt6QKk4orhgdHcYmk-lyY9aNOnE2ppxflExJC537CvfhHKxS6T2qpV3UJI2It_1sRG5Oq9lWM4jMQqf_a77Docuu5febp3Bp9-WNuWIl4SYZ8wkg108CKs33RAi4a3HqkdoumbWu3liPwByajhc123yOxpVUQ7aSSYzWUYXD68XZZfFp8jR5f26mgXF6eu4432kZM4C_g',
  45: 'https://lh3.googleusercontent.com/aida/ALJJyrDwaQ43Vm6dTiocTd4K_pyo2vMcjCX1oQk-XjPwy3r7pQLvsKC5DW2RSQROVyFJD8w9HDybZmjgZFTNygdNTrQa83mojAiP4ASE6WPuco7f7OA9_S6TXUmiG3YowBxeJynHw4OUOk12qfcb9W5JyGM4AsN9M0bpigrGGAOy2JBSO4I8G8NGWnpooLaECeXZX3vCWvJ0DyoiBGmuBh2thn_LC9v2OXEAN_WwOYjG-9BIkCsIi8rRmnZ3UMMTrnEbdQ',
  46: 'https://lh3.googleusercontent.com/aida/ALJJyrDGq9gEUQLRlzunhKpEHD4IHvjaL-h15ZZSFdyFbhpoX9CP09cBljYxbL4TQJCYek-Y_E6g-1X1RJAFZ2A3KYiU41HFq2yDSezWAhqo_byskaFMpxyjb_HkJn7eAF4pDD7mXX2PBsN3DGXCyYqjDxrqxkpXM8TzDWnM86scQO5l2d1uZ4a4RpNEs7JEpT9i02HlnLF_4-LlKs0-FM046Otz0ZLLjl5zgl--C3rnBfNlmni6_1WqQR7iEnJC7XEd',
  47: 'https://lh3.googleusercontent.com/aida/ALJJyrDLrozItsDPgqzOr_qHo945fh9Naglx_fUXfKCkrcnkKHr04eH8QOAszzVudG9bF-jPh-aeW89pMimI_vrDupCNy7LQAZPU1lp-Kd7yi8ob9VNQF6JvGC9U8ysK8d9rUv_Oqde5d1EX41rEtR-mb6V5R7Wh5rXPmZ61JI7SQPnS8XLOjIY82kkWLd9t3kLeI72jCbPExP-C6uHkhDzGLO2Hm_B8A91sqK1snqsCGjzfrRKutGMA4XS3oJeEPqRAwlTWQf4',
  48: 'https://lh3.googleusercontent.com/aida/ALJJyrA10IymmMFBGFbVRfPI6Jp1XQBY367Zg_AEK7-DUxICzyKi0HIpFpwkfQWk2w_fR64Gddvj23NxqZtZ7rwk0s1Fh1W0rSc3UanpYHYyUFjulHbnfylb7OyDOrmxn5LroKYN3fa3cJOJVd5aptkeZ5XPvACI0fVxYSp9q3-jA-MxA5za3xbfusUuloWyPCIvadwuFMqTKo6iihjwC4hQXJI91bBPsEae5hEuX5C5HhW0eNGcIyw8WWC4A46N',
  49: 'https://lh3.googleusercontent.com/aida/ALJJyrA5045-V9v3CTEJ5sek243-QrRARZjEu8Imazdiqiv2MreWzvfsqgMYSBuL1ohj-IhGuHlxh6IIi4d6bvNVLuXEvus0c64CNqgcW5h-hUvhalm-giBOhkhrGdNigph2M9RTKC9YYTFGZ6fuxR-_hu_ANTYYaKsSXR4vzn8mnlMOR95VWuB7kPDLHlyuOJ_jfXFCuDtvxD0RumweCDgYhmmwyB1AGXlxQ0xez2yvVPwvKFDXfi25eQdDNG8',
  50: 'https://lh3.googleusercontent.com/aida/ALJJyrA0jHn25Drd5q2AZ1SaqdP8gUKS4l46BZP2J3WdyiLQ4YMJv3eV2-kWc9zAziGxzYtQMyMkLYRJiEtAVavkfv-HM5sD9e_5FVJYxvfhV9_yYOLvmpW_H3ckh2f_BMxYjscOU31ao7SThsxRqs4Y6d6spGXs54NS3ur0HSQ7XxiqJaeUeIPsg65k8AIlwAt0KjCSm8ATMYVgg-_bFOwdTdkDzWmOF-HtjWbnbAyJM93E3lAxGX0Q__CDXA',
  51: 'https://lh3.googleusercontent.com/aida/ALJJyrB_M-OoQpA6BBk8VXujwiNwKFBT6UHT_68lieccwPXqkxt3laDvNemW0SZKK4w30aKhGUC9ecD-e-9Uk2w9vhhp1r-O5ot4zXx5pDrl_25moOqU8MS4J0RyBr2UfFGolXWkWgIN1X1PgSsQb5-jpW1iHP961RKiECrAbqxcZcUJPWJ_l2lHe6yBQ0wlfd4GdPn8puy86Nc3Ww6xt-_4j9yFeOut3u_5W6iI8tFJWjIakMDbkWfzNZyfndw',
  52: 'https://lh3.googleusercontent.com/aida/ALJJyrBZJDhatcVI1P8nfbm-7gaO2-Ec6s6VlxrT2MdBxaqhUvwXyy7aDrvliFA6r9zAAg5TipkhQcZbogGH8RVnFrl1oUoS7iiYxdr9nifrNOgNFat0PVYZMJXufgUqqelSJwolPgZkC4nXtG7KDa8QzvOVOgBR5VJ_qtubbVPqZpcIO1mPmz8zS6ViaG7u4LH3gwkFGc7ZcHb8Is_kDNCThjqBhlaeGiGtsVZHmiEnLAnQkhjYAL-Al-W1o-YqoIl6b9Vb',
  53: 'https://lh3.googleusercontent.com/aida/ALJJyrC2giT3rI0pG8CJZ0hnFhLJn4epBcs36KH3E3gp_b_K5TDLa_Nxl8nKeLeT6ouNCacYET3lash-pe_XPunjuSMLbx8bWLwPt7ZrzNt_rYL3VCXsmQWaGd9AEmNDVx7u6p4b-jAYsA2yHs5bXkPFohIUBhHEwQIcYGEO2wFBRrmZm3-GDJu4Y91X8ltO5IAyOugRelza_86_gV24XH0VLG1AdnjhauqZ-6871jFJkNi087wKQN-jfqTdlV0',
  54: 'https://lh3.googleusercontent.com/aida/ALJJyrBmfUiCgKzEZyoTSMuhSLyau10e_o9KqGEgVIqsqWguBA86p7FhG7Y3ot23O54Kf8Vt1YfZele6VV--K-GbqJjQlSMNl0-NciQinryjp_7JXj7HnCdQBaE5ihxQM_0HIXke3sbo3CDTqZ__rO-WO_1pmz-TADdqjz3OrXUMBVe6rb9bL6E9-ZtM2WL86OFFwj6tLZyp4SHPWbG7O6EY9vU--O3BjVg8MM7Sz10-IAuHt5ST5gJEfuFAqDl9o61EdQ',
  55: 'https://lh3.googleusercontent.com/aida/ALJJyrDqVUX4IFxuP21deEF0BeFiqd8s08ARPZBVqTCF3a4A7Gwh9kqH_CD-0Ny3VwoNg9HvCZOSqPyYMObPp7gjNDm_rOUzD25-QeHefUufKizjF5FWbtcAB2KIg8dsf2aRvh88F0VzwqrLQfZcCdFYW_M4UHgln6_bGOw5m4Mrli7BRkGiCe5niiFSyVPP5_3MYpqXNLQjdEXTbW9eUMptbzM2qwj21WfNbP_U90uAhO-nH0Ok_jma1eKcCFPAJg',
  56: 'https://lh3.googleusercontent.com/aida/ALJJyrB06KImZg9zFUlIgepzdIHxdVq7cgTPOvw_IHlKJ6U8HngiJL6h4dQLKNGroXgMPbUU3pTQGDOuP08FYv1o6afvOa_mUUky0XDn-F18c3qUR9otE-C9bHsCPFl8uYTI9v9U_5wtmSK9__xB1hVi-mTH83TNrCMdeICs4UTNyBTiv85RF-R7z1PbgRpPzBXknT1mza4nExDr1ct6WEcBwJlOlclaoxvF9V7TRa57UzX-k56DP_s9',
  57: 'https://lh3.googleusercontent.com/aida/ALJJyrAkQyP6dkr27KVCmJAh7bef6ruMk0YjpIJ9X8H9JeWtKb3HRlsXfCXEScek88ypYiCl1kgdIfW4tR5Ldr1RWH9eblCCNhn1xRRBVVhuRNELFQXxCBfNGIwB91SjuC2boVZAr_kXu7yEwwZlnuyyAbz-_zwdfgZVGX6Icc0DEVLdNLDLTCmZZLsDDL0QfwvYuMNBCEWOy2xq_D6RsRwGvLgSJA5C3aB8bsvg9sLPrP0rGzy7iEm7dIOrMeRj',
  58: 'https://lh3.googleusercontent.com/aida/ALJJyrAKaN-hTCr4sxzqOP3xhoStspKX8HuVXlwPWcoAsfAUoluYuMlA4x75dsDJ_WbGk0HGaS_bXGcMQocbz6d_rxrhJ7VdEE2jqfWXRMEP0kM1n6yCslSlwqAsVsPN6AAizA1yNVc0HF9q1sJtuXdeSflFW8UcH4W2XO6qPW9rs6DMc5XaMNSSPF-ive16ChKpdcccDa9tnrkBCuuMnraJVXxvm1_g3xKCJm46fQb7AenKw6gfIZcmQh7m_kiUFcA',
  59: 'https://lh3.googleusercontent.com/aida/ALJJyrA75pFfLpjvEfpHK36mklUEayAvLWuRL5lc3iEiTqtomfoKPkv2ZOzHDSpS2RKwMoBJ0PuuURy6PStkX_6RhxKG36uawFmkyotL-MHrggqTETJxJc3Kt4nLms5Z5qqzvvQ8CyoWEvi1u7TqsexdMwl6rr2fPg1XxZJJYLNK9EMgSNvou59230YawhM9FWbEWKRZIUtVUktgNrSJ3cpJqzwH_SSjHaiIPcTKWG2_lJzx7d2VletOH8EpYwUh98klUkFm',
  60: 'https://lh3.googleusercontent.com/aida/ALJJyrC9ANIGUQLb2S3UKCX7WvLw-N7VHlrpClD44xhe8qbuRktGyUTs90piHC-nuW3Xw44pan9g-rhIMyaUAMGoIelfDEOyca9E_oj4rbl2gjyD-Ft7UxwqEYZMaFJnXZ9cm-Fl_Bc7BmPc2Sl2vkC94KubEhZth-uEISlwPVkaM7B4K8yzPjjwxLGfVfMZ4AXU75cTnxall3yf8Y_oGU276kwfvPTthQSpEowrXYsw74T6FlIOpCoaZkahBWsf_r7N',
  61: 'https://lh3.googleusercontent.com/aida/ALJJyrAljtnCH3Abxq7anmn5GdMGxlih-hSQD7PFXo25qe5EXVV3VwtW2WjAKNclW4alBltW3TjLt1tmo80lBmIDDnRKk4gBH2-L8SrMjt_c44drgCt4jwvRgA1ad9PVjdZlRsAZB-BEOOX4CoU3KWH9srSdXdIK2mX4J-1TuHmlmDUDyexxrQ5GTeSzDoyj1H-A86gFVP2qT-oM-P0T6oK4kigtbscWdwAU00C1BuQ2Md8WAa9uxIuo5jZ7hQ',
  62: 'https://lh3.googleusercontent.com/aida/ALJJyrAdNAwhlirq6U53yxxUXiZzqMkxGXNtnDpmRjohjFopYz-VAxs41tG92q7P_F0GIw55EBorFt46mdw93hCdZ1yILClFmFuibpoHrGPTMhNgreSTFnN3SQq9CH_iHH-snWTIaHRn29UFq4yVOR21zWXTyI4emzwl21Z7FLvxz630jt6q7qUl37JAL9KnxONzA-ZEpAA3Xoe_Hg_vpawQZVxlI0zK0IwdWsD2Yc16vmjHnAbscHVlTu0xJEGS8mdLcklqrw',
  63: 'https://lh3.googleusercontent.com/aida/ALJJyrAqkcY4Z5irIhhNLEQq9eMyzqolv8dKuamzjmAhzH7XfVSTKQh2zEF71YEMc7hW4TtNsoTru4QSoxT50qsVYxHXAjlwQEGan7YJnfXeX5MtNziPj41n31ClZUFHFxmMTRlXDMiw6nb-_B4JIaAt2fs18dnF6b_LKWbRoPbFwe9aF-Devcv1jyguAb4ycLQr2Y5i8HVkQdrMHBGTvuiPWVFP6arE-2JqnCWQE4LZ9IUpDShemyW8jJqkyCW8hDLsWA',
  64: 'https://lh3.googleusercontent.com/aida/ALJJyrBjAcVVMmU_okGYhGM1nODTwJ_6PGxjTR5j9Ut9hGvytgtSTADUv9c1b_mZXOlRe7wKk3d8qhYmU0KtcERKyS1VEAIFwHKMkocfKS7ec0V6CyxJhW_W16AocKcEo4nOcvEWcUaSXCNXBBjn83Ct6ReohEdFmGLiLE8AgrVH0-9886bBpUhZy3odhqzjjoBS0nfjnBKSzEAXtdAZttM_5vSwJf923bTze5jkWAdftbgZnHQkFFLVdoAzm-T-YEkw8VJNfQ',
};

const RAW_LESSONS: Array<[number, string, string, string, string]> = [
  [1, 'Basics', 'Tools & materials', 'Build a reliable starter kit: HB & 2B pencils, kneaded eraser, sharpener, fineliner, brush pen, and short ruler.', 'Test each pen and pencil on the practice grid to learn its natural stroke width.'],
  [2, 'Basics', 'Line weight & clean inking', 'Compare tentative beginner lines with confident ink contours: thicker outer silhouettes and thinner inner details.', 'Pull strokes toward your body in one smooth motion instead of sketching short hairy lines.'],
  [3, 'Basics', 'Head construction: circle & guidelines', 'Build a solid manga head from a cranium circle, vertical center axis, eye line, and tapered jawline.', 'Keep construction lines feather-light so they erase cleanly after inking.'],
  [4, 'Basics', 'Manga face proportions', 'Map out the six horizontal landmarks: crown, brow line, eye line, nose tip, mouth line, and chin.', 'Notice how manga eyes sit lower than realistic eyes, giving characters youthful appeal.'],
  [5, 'Faces', 'Girl – front view', 'Draw a cheerful teenage girl looking straight ahead with a chin-length bob, choppy bangs, and a star clip.', 'Leave roughly one eye-width of space between the two eyes for balanced symmetry.'],
  [6, 'Faces', 'Girl – ¾ view', 'Turn the head three-quarters left so the far eye narrows slightly and the cheek contour curves smoothly.', 'Shift the vertical center line toward the direction the character is facing.'],
  [7, 'Faces', 'Girl – profile', 'Draw a full side profile facing left with a high ponytail, pointed nose bridge, and clean jawline.', 'Align the ear behind the vertical midpoint of the skull circle.'],
  [8, 'Faces', 'Boy – front view', 'Construct a teenage boy facing forward with a slightly squarer jaw, short spiky hair, and a confident grin.', 'Keep the brow line flatter and closer to the eyes than on female faces.'],
  [9, 'Faces', 'Boy – ¾ view', 'Angle a teenage boy three-quarters right with messy medium hair and a hoodie collar.', 'Use overlapping hair clumps to wrap naturally around the forehead.'],
  [10, 'Faces', 'Boy – profile', 'Draw a boy in side profile facing right with short undercut hair and a neutral expression.', 'Connect the neck slightly forward from the base of the skull for natural posture.'],
  [11, 'Faces', 'Kid – front view', 'Draw an 8-year-old child with a rounder face, very large round eyes, and a short bob with a cowlick.', 'Place the facial features lower in the head circle to emphasize youth.'],
  [12, 'Faces', 'Kid – ¾ view', 'Draw a playful 8-year-old boy in three-quarter view with messy short hair and a gap-toothed grin.', 'Keep the chin soft and rounded rather than sharp.'],
  [13, 'Faces', 'Adult woman – front view', 'Lengthen the face with a narrower chin, slightly smaller eyes, and long wavy hair tucked behind one ear.', 'Raise the bridge of the nose and refine the cheekbones for maturity.'],
  [14, 'Faces', 'Adult man – front view', 'Define a stronger jawline, narrower eyes, short neat hair, and a shirt collar with a loosened tie.', 'Use slightly heavier ink weight along the jaw and brow ridge.'],
  [15, 'Eyes', 'Big sparkly eyes', 'Draw large expressive eyes with oversized irises, multiple round white highlights, and long curled lashes.', 'Place the main highlight consistently on the same side of both irises.'],
  [16, 'Eyes', 'Sharp hero eyes', 'Shape narrow angular eyes with a thick upper lash line, compact irises, and straight determined brows.', 'A crisp diagonal slant at the outer corner instantly reads as heroic focus.'],
  [17, 'Eyes', 'Sleepy half-closed eyes', 'Lower the heavy upper eyelid across the top third of the iris and pair with relaxed, slightly curved brows.', 'Keep the lower lid soft or minimal to emphasize drowsiness.'],
  [18, 'Eyes', 'Cool narrow eyes', 'Tilt narrow eyes slightly upward at the outer corners with medium irises and thin, calm brows.', 'Less white space around the iris creates a composed, stoic look.'],
  [19, 'Eyes', 'Round kid eyes', 'Draw tall, circular irises with two oversized white highlights and simple short lashes.', 'Keep the pupil large and soft so the expression stays bright and innocent.'],
  [20, 'Eyes', 'Villain eyes', 'Shrink the pupils inside narrow lids, pull sharp angled brows inward, and add short furrow lines.', 'Leaving extra white sclera around a tiny pupil signals intensity.'],
  [21, 'Eyes', 'Closed happy eyes', 'Curve both eyes into clean upside-down U arcs with short outer lashes and raised brows.', 'Vary the line thickness slightly at the peak of each arc for charm.'],
  [22, 'Eyes', 'Teary eyes', 'Draw tears welling along the lower lids, wobbly highlights, worried brows, and a single falling drop.', 'Slightly wavy lower lash lines convey emotion without heavy shading.'],
  [23, 'Expressions', 'Happy', 'Pair closed joyful U-curve eyes with a wide open smile and small celebratory sparkles.', 'Raise the cheeks slightly so the smile pushes up toward the eyes.'],
  [24, 'Expressions', 'Angry', 'Pull furrowed brows down, narrow the eyes, grit the teeth, and add a classic cross-shaped anger vein.', 'Angle the mouth downward at the corners to sharpen the scowl.'],
  [25, 'Expressions', 'Sad', 'Tilt the inner brows upward, lower the gaze, and draw a small downturned mouth.', 'Drooping the shoulders slightly reinforces the quiet mood.'],
  [26, 'Expressions', 'Shocked', 'Widen the eyes with tiny pupils, drop the jaw wide open, add a sweat drop, and spike the hair upward.', 'Exaggerate the white space around the iris for instant comedic or dramatic impact.'],
  [27, 'Expressions', 'Blushing', 'Add short diagonal blush hatches on each cheek, glance the eyes sideways, and curve a shy wobbly smile.', 'Keep the blush strokes parallel and evenly spaced.'],
  [28, 'Expressions', 'Smug', 'Half-close the eyes, raise one eyebrow higher than the other, and tilt a lopsided smirk.', 'Asymmetry between the two brows sells the playful confidence.'],
  [29, 'Expressions', 'Crying', 'Draw twin streams of tears flowing down the cheeks, a wobbly open mouth, and upturned worried brows.', 'Break the tear streams into clean outline ribbons rather than solid fills.'],
  [30, 'Expressions', 'Determined', 'Narrow the eyes with a strong highlight, set the jaw firmly, and add a headband across the forehead.', 'Keep the brow line straight and low over the upper lashes.'],
  [31, 'Hairstyles', 'Short spiky', 'Group hair into sharp triangular clumps radiating from the crown on a three-quarter head.', 'Vary spike sizes so the silhouette feels dynamic rather than uniform.'],
  [32, 'Hairstyles', 'Bob with bangs', 'Frame the chin with a smooth curved bob and straight blunt bangs across the forehead.', 'Always draw the skull circle first so the hair sits above it with natural volume.'],
  [33, 'Hairstyles', 'Long straight', 'Flow long straight strands past the shoulders with a few loose accent hairs near the tips.', 'Use long, continuous ink strokes from crown to shoulder.'],
  [34, 'Hairstyles', 'Twin tails', 'Tie two high pigtails with ribbons on both sides of the head, letting the tails fan outward.', 'Show the hair pulling inward toward the ribbon ties before flaring out.'],
  [35, 'Hairstyles', 'High ponytail', 'Sweep hair up to a scrunchie at the back crown so the ponytail swings cleanly behind.', 'Add side bangs to frame the ear and cheek.'],
  [36, 'Hairstyles', 'Messy shaggy', 'Layer jagged, overlapping locks with long bangs partially covering one eye.', 'Hint at the hidden eye lightly or let the hair silhouette carry the mystery.'],
  [37, 'Hairstyles', 'Long wavy', 'Draw loose S-shaped waves cascading past the shoulders with rhythmic outer contours.', 'Keep the wave peaks staggered between left and right sides.'],
  [38, 'Hairstyles', 'Double buns', 'Place two round buns on top of the head with short loose strands framing the cheeks.', 'Tuck small crease lines where the bun meets the scalp.'],
  [39, 'Chibi characters', 'Chibi proportions', 'Build a 2-heads-tall chibi character: oversized head equal in height to the entire torso and legs.', 'Simplify hands and feet into soft mittens and rounded shoes.'],
  [40, 'Chibi characters', 'Chibi girl', 'Draw a waving 2-head-tall chibi girl with twin tails, oversized sparkly eyes, and a simple dress.', 'Skip detailed collarbones and knees to keep the chibi silhouette cute.'],
  [41, 'Chibi characters', 'Chibi boy', 'Pose a 2-head-tall chibi boy giving a cheerful thumbs-up in a hoodie and shorts.', 'Exaggerate the grin and keep the limbs short and tapered.'],
  [42, 'Chibi characters', 'Chibi cat', 'Draw a sitting chibi cat with a round body, oversized head, huge eyes, and curled tail.', 'Place the tiny paws close together at the center of the chest.'],
  [43, 'Chibi characters', 'Chibi expressions', 'Practice four chibi heads in a 2×2 grid: happy, angry, crying, and surprised.', 'Push facial features wider and bolder than on standard teen faces.'],
  [44, 'Chibi characters', 'Chibi in a hoodie', 'Draw a chibi wearing an oversized hoodie with sleeves covering the hands and cat-ear hood up.', 'Let the sleeves droop past the fingertips for cozy silhouette appeal.'],
  [45, 'Chibi characters', 'Chibi wizard', 'Dress a 2-head-tall chibi in a floppy pointed hat and robe holding a star-tipped wand.', 'Tilt the hat brim slightly to frame the excited eyes.'],
  [46, 'Chibi characters', 'Chibi ninja', 'Pose a chibi ninja mid-jump with one knee up, a flowing scarf, and a lower-face mask.', 'Use the flowing scarf to show the direction of the jump.'],
  [47, 'Bodies & poses', 'Body proportions', 'Measure a standard teenage manga character at roughly 7 heads tall from crown to sneakers.', 'Mark the chin, chest, waist, hips, and knees before drawing clothing.'],
  [48, 'Bodies & poses', 'Standing', 'Shift weight onto one leg with one hand in a jacket pocket for a relaxed natural stance.', 'Tilt the hips slightly opposite the shoulder line to avoid a stiff posture.'],
  [49, 'Bodies & poses', 'Walking', 'Draw a side-view mid-stride walk with arms swinging naturally opposite the legs.', 'Lean the torso slightly forward to convey momentum.'],
  [50, 'Bodies & poses', 'Running', 'Angle a three-quarter sprint leaning forward with arms pumping and ponytail flying back.', 'Keep one foot off the ground and bend the knees sharply.'],
  [51, 'Bodies & poses', 'Jumping', 'Capture a joyful mid-air leap with both arms raised high and knees tucked.', 'Arch the back slightly and flare the shirt hem upward.'],
  [52, 'Bodies & poses', 'Fighting stance', 'Plant feet wide apart with knees bent, fists raised, and a focused expression.', 'Keep the center of gravity low between both feet.'],
  [53, 'Bodies & poses', 'Sitting', 'Draw a three-quarter seated pose cross-legged on the floor holding a sketchbook.', 'Overlap the knees and forearms cleanly to show depth.'],
  [54, 'Bodies & poses', 'Victory pose', 'Punch one fist up in the air while making a peace sign with the other hand and winking.', 'Use a gentle S-curve through the spine to keep the pose lively.'],
  [55, 'Hands', 'Open hand', 'Draw a palm-facing open hand with spread fingers radiating from a simple rectangular palm.', 'Notice how the middle finger is longest and the thumb angles outward.'],
  [56, 'Hands', 'Fist', 'Construct a clenched fist at a slight angle with clearly stepped knuckles and tucked thumb.', 'Treat the curled fingers as a single blocky wedge before separating them.'],
  [57, 'Hands', 'Pointing', 'Extend the index finger cleanly to the side while curling the remaining three fingers.', 'Keep the wrist aligned with the forearm bone for a strong gesture.'],
  [58, 'Hands', 'Peace sign', 'Raise the index and middle fingers in a V shape while tucking the ring and pinky fingers.', 'Overlap the thumb lightly over the curled ring finger.'],
  [59, 'Comic toolkit', 'Speech bubbles', 'Practice six empty bubble types: round speech, cloud thought, spiky shout, wavy scared, narration box, and dashed whisper.', 'Always leave generous breathing room inside bubbles for lettering.'],
  [60, 'Comic toolkit', 'Speed lines', 'Fill a square panel with radial speed lines converging toward a clean empty center circle.', 'Taper each line from thick at the border to razor-thin near the center.'],
  [61, 'Comic toolkit', 'Effects: impact, sound, sparkle', 'Draw four classic manga effects: jagged impact starburst, four-pointed sparkles, puffy dust cloud, and motion swoosh.', 'Keep effect outlines bold and graphic with zero gray shading.'],
  [62, 'Comic toolkit', 'Emotion symbols', 'Draw six shorthand manga symbols: anger vein, sweat drop, blush lines, light bulb, sparkles, and storm cloud.', 'Place symbols just outside the head contour so they stay readable.'],
  [63, 'Comic toolkit', 'Panel layouts', 'Design a 6-panel page with clean black borders, white gutters, one wide top panel, and a diagonal cut.', 'Keep gutter widths consistent across the page for smooth reading flow.'],
  [64, 'Comic toolkit', 'Your first 4-panel comic', 'Combine everything into a 4-panel vertical comic strip starring a chibi girl and a cookie-stealing chibi cat.', 'Tell the joke clearly through pose and expression—even without speech bubbles!'],
];

export const LESSONS: Lesson[] = RAW_LESSONS.map(([num, sectionId, title, summary, tip]) => {
  const sec = SECTIONS.find((s) => s.id === sectionId)!;
  const leftPage = 4 + (num - 1) * 2;
  const rightPage = leftPage + 1;
  return {
    num,
    sectionId,
    sectionIndex: sec.index,
    title,
    summary,
    tip,
    imageUrl: IMAGES[num],
    leftPage,
    rightPage,
  };
});
