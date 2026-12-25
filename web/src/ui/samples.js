import lawFirm from '../samples/law_firm.json';
import realEstate from '../samples/real_estate.json';
import shop from '../samples/shop.json';

export const SAMPLES = {
  shop: { label: 'Shop', path: 'shop', cases: shop },
  law_firm: { label: 'Law firm', path: 'law', cases: lawFirm },
  real_estate: { label: 'Real estate', path: 'realestate', cases: realEstate },
};

export const addressOf = (name) => `http://127.0.0.1:8000/${SAMPLES[name].path}`;
export const casesOf = (name) => JSON.stringify(SAMPLES[name].cases, null, 2);
