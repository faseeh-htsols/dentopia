export interface IinnerServices {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  header: IServiceHeader;
  threeBoxes: IThreeBenefits;
  howWorks: IHowWorksService;
  ourWork: IOurWork;
  readyToCTA: IReadyToCta;
  whyDentopia?: IWhyDentopia;
  why: IWhyService;
}
export interface IServiceHeader {
  highlight: string;
  description: string;
}
export interface IWhyService {
  bgImage: string;
  image: string;
  heading: string;
  paras: string;
  headingTwo?: string;
  lists?: string[];
}
export interface IThreeBenefits {
  heading: string;
  height?: boolean;
  boxes: IBoxesServices[];
}
export interface IBoxesServices {
  id: number;
  icon: string;
  title: string;
  description: string;
}
export interface IHowWorksService {
  para: string;
  title: string;
  description: string;
  height?: boolean;
  bgImage: string;
  cardData: IHowWorksBoxes[];
}
export interface IHowWorksBoxes {
  id: number;
  icon: string;
  badge: string;
  title: string;
  description: string;
}
export interface IOurWork {
  headingOne: string;
  headingTwo: string;
  height?: boolean;
  cardData: IOurWorkBoxes[];
}
export interface IOurWorkBoxes {
  id: number;
  icon: string;
  description: string;
}
export interface IReadyToCta {
  title: string;
  para: string;
  bgImage: string;
}
export interface IWhyDentopia {
  title: string;
  description: string;
  cardData?: IWhyDentopiaBoxes[];
}
export interface IWhyDentopiaBoxes {
  id: number;
  img: string;
  badge: string;
  description: string;
}
export interface IBannerReuse {
  tag?: string;
  heading: string;
  para?: string;
  btn?: string;
  href?: string;
}
export interface IAccordion {
  question: string;
  answer: string;
}
export interface IFaqs {
  heading: string;
  accordion: IAccordion[];
}
