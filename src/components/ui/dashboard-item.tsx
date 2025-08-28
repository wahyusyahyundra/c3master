import Image from 'next/image';

interface Props {
    image: string;
    name: string;
    data: string;
}

export default function DashboardItem({ image, name, data }: Props) {
    return (
        <div className='dashboard-info'>
            <div>
                <Image src={`/images/svg/${image}.svg`} alt={image} width={24} height={24} />
            </div>
            <h5>{name}</h5>
            <h3>{data}</h3>
        </div>
    );
}
