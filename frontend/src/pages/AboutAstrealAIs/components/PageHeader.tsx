interface PageHeaderProps {
   title: string;
   description: string;
}

function PageHeader({title, description}: PageHeaderProps) {
   return (
        <div className="flex flex-col gap-1 w-full ">
            <h1 className="text-[24px] font-normal text-[#202124]">
                {title}
            </h1>
            <p className="font-light text-[14px] text-[#6C757D]">
                {description}
            </p>
        </div>
   )
}

export default PageHeader;