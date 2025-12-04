import { HouseInfo } from "../models/houseInfo";

export const HouseInfoData: HouseInfo[] = [
    {
        name: 'Hogwarts',
        primaryColor: 'purple',
        secondaryColor: 'white',
        emblem: "src/assets/img/Hogwarts.png",
        apiId: ""
    },
    {
        name: 'Gryffindor',
        primaryColor: 'darkred',
        secondaryColor: 'gold',
        emblem: "src/assets/img/Gryffindor.png",
        apiId: "0367baf3-1cb6-4baf-bede-48e17e1cd005"
    },
    {
        name: 'Ravenclaw',
        primaryColor: 'royalblue',
        secondaryColor: 'saddlebrown',
        emblem: "src/assets/img/Ravenclaw.png",
        apiId: "805fd37a-65ae-4fe5-b336-d767b8b7c73a"
    },
    {
        name: 'Hufflepuff',
        primaryColor: 'yellow',
        secondaryColor: 'black',
        emblem: "src/assets/img/Hufflepuff.png",
        apiId: "85af6295-fd01-4170-a10b-963dd51dce14"
    },
    {
        name: 'Slytherin',
        primaryColor: 'green',
        secondaryColor: 'silver',
        emblem: "src/assets/img/Slytherin.png",
        apiId: "a9704c47-f92e-40a4-8771-ed1899c9b9c1"
    }
]

export function GetHouseInfo(name:string) : HouseInfo {
    const houseInfo = HouseInfoData.find((house) => {
        return house.name === name;
    })
    if (houseInfo) {
        return houseInfo
    }
    else {
        return HouseInfoData[0]
    }
}