type TitleProps = {
  title: string;
  subTitle: string;
};

export default function Title({ title, subTitle }: TitleProps) {
  return (
    <h2 className="mb-20 text-4xl text-center font-bold">
      {title} <span className="text-cyan-500">{subTitle}</span>
    </h2>
  );
}
