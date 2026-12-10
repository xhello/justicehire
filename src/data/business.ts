/**
 * Facts about the centres that are the same in every language.
 * Source: www.tcmsalud.com (contact details in its footer and its
 * "服务网点" outlet pages, December 2026).
 */
export const business = {
  name: "TCMSALUD",
  // Site name on tcmsalud.com.
  nameZh: "欧洲中医自然健康管理中心",
  site: "https://www.tcmsalud.com",
  email: "eurochn2008@gmail.com",
  address: {
    street: "Carrer de Torres i Amat, 3",
    unit: "Local 2",
    postalCode: "08001",
    city: "Barcelona",
    country: "ES",
  },
  phones: {
    // "电话" on tcmsalud.com.
    landline: { display: "+34 933 239 408", tel: "+34933239408" },
    // "手机", also WhatsApp and WeChat.
    mobile: { display: "+34 691 835 222", tel: "+34691835222", whatsapp: "34691835222" },
  },
  // The "导航" (directions) link on the Barcelona outlet page.
  mapUrl: "https://maps.app.goo.gl/yqoC5TLZaxyeCUHP9",
  // The two centres in Poland listed on tcmsalud.com.
  poland: {
    termy: {
      address: "ul. Warszawska 52, 96-320 Mszczonów",
      phones: [{ display: "+48 668 756 797", tel: "+48668756797" }],
      mapUrl: "https://maps.app.goo.gl/8R685G4DMB6G78xQ8",
    },
    town: {
      address: "ul. Północna 8A lok. 3, 96-320 Mszczonów",
      phones: [
        { display: "+48 605 033 006", tel: "+48605033006" },
        { display: "+48 736 381 123", tel: "+48736381123" },
      ],
      mapUrl: "https://maps.app.goo.gl/VfH5m2wKBeBTP9eA9",
    },
  },
} as const;
