declare module "*.module.scss" {
    interface IClassNames {
        [key: string]: string;
    }
    const classNames: IClassNames;
    export default classNames;
}

declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.svg" {
    const content: React.FunctionComponent<React.SVGAttributes<SVGElement>>;
    export default content;
}

declare const __PLATFORM__: 'mobile' | 'desktop';