type Props = {
  poster: string;
  title: string;
  date: string;
  overview: string;
};
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import Image from "next/image";
import { Card, Button } from "antd";

export default async function MovieCard({
  poster,
  title,
  date,
  overview,
}: Props) {
  return (
    <Card
      styles={{ body: { padding: 0 } }}
      hoverable
      className="!border-0 !rounded-none shadow-lg w-[451px] h-[279px]  "
    >
      <div className="flex">
        <div>
          <Image
            src={`https://image.tmdb.org/t/p/original${poster}`}
            alt={title}
            width={183}
            height={281}
          />
        </div>
        <div className="p-4">
          <h1 className=" max-w-[228px] text-[15px] font-medium">{title}</h1>
          <time className="text-[#827E7E]">
            {format(new Date(date), "dd MMMM yyyy", { locale: ru })}
          </time>
          <div className="flex gap-2">
            <Button className="!w-[55px] !h-[20px] !text-[12px] !rounded-none !bg-amber-50 !text-[#827E7E] ">
              Action
            </Button>
            <Button className="!w-[55px] !h-[20px] !text-[12px] !rounded-none !bg-amber-50 !text-[#827E7E]">
              Drama
            </Button>
          </div>
          <p className="w-[228px] h-[129px] text-[12px] line-clamp-6 ">
            {overview}
          </p>
        </div>
      </div>
    </Card>
  );
}
