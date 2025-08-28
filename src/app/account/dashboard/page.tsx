"use client";

import Image from "next/image";
import Link from "next/link";
import DashboardItem from "@/components/ui/dashboard-item";
import {
    ClaimRoyalty,
    ReferralLink,
    TotalIncome,
    UserTab,
} from "@/components/dashboard";

import useContract from "@/hooks/useContract";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAccount } from "wagmi";
import useUser from "@/hooks/useUser";

import AppDatabase from "@/service/firebaseDb";

import {
    addressToId,
    amountToBNB,
    getTotalIncome,
    getTotalPrice,
    timeDifference,
    timePassed,
} from "@/utils";

import { levelNames, levelPrices } from "@/constants/index";
import { parseEther, zeroAddress } from "viem";

function Dashboard() {
    const searchParams = useSearchParams();
    const firebase = new AppDatabase();

    const { user, fetchUser } = useUser(searchParams.get("referrer"));
    const { address } = useAccount();
    const { loadTotalUsers, loadRoyalties, upgrade, autoUpgrade } =
        useContract();

    const [royalties, setRoyalties] = useState<
        { amount: bigint; people: number }[]
    >([]);
    const [totalUsers, setTotalUsers] = useState(0);
    useEffect(() => {
        loadTotalUsers().then((data) => setTotalUsers(data));
        loadRoyalties().then((data) => setRoyalties(data));
    }, [address]);

    const [royaltyTimeLeft, setTimeLeft] = useState("00:00:00");
    useEffect(() => {
        setTimeout(
            () => setTimeLeft(timeDifference(user.royaltyCollectionTimestamp)),
            1_000
        );
    }, [royaltyTimeLeft]);

    const [activities, setActivities] = useState<Activity[]>([]);
    useEffect(() => {
        if (user.owner == zeroAddress) return;
        firebase.loadActivities(user.owner).then((data) => setActivities(data));
    }, [user]);

    const handleUpgrade = async (isAuto?: boolean) => {
        if (isAuto) await autoUpgrade();
        else await upgrade(user.level, 1);
        await firebase.addActivity(user.owner, user.level + 1);
        fetchUser();
    };

    return (
        <main className="flex flex-col gap-y-8">
            <div className="flex max-lg:flex-col max-lg:[&>*]:w-full gap-x-6">
                <section className="w-1/3 flex flex-col gap-y-6 max-lg:mb-8">
                    <TotalIncome
                        className="lg:hidden"
                        income={getTotalIncome(user)}
                    />
                    <UserTab user={user} />
                    <ClaimRoyalty
                        className="max-lg:hidden"
                        user={user}
                        fetchUser={fetchUser}
                    />
                </section>
                <section className="w-2/3 max-lg:[&>*]:w-full flex flex-col gap-y-6">
                    <TotalIncome
                        className="max-lg:hidden"
                        income={getTotalIncome(user)}
                    />
                    <section className="lg:hidden w-full font-poppins dashboard-section-yellow-to-green">
                        <div className="mb-6 flex items-center justify-between">
                            <h4 className="font-semibold">Level Upgrade</h4>
                            <Link
                                className="font-light text-xs underline"
                                href={"/"}
                            >
                                View Upgrade Benefit
                            </Link>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex flex-col">
                                <h3 className="text-xl">
                                    {levelNames[user.level]}
                                </h3>
                                <h4 className="font-bold">
                                    {amountToBNB(getTotalPrice(user.level))}
                                </h4>
                            </div>
                            <div className="flex items-center gap-x-3">
                                <button
                                    className="yellow-button mt-3 font-semibold"
                                    onClick={() => handleUpgrade(false)}
                                >
                                    Upgrade
                                </button>
                            </div>
                        </div>
                    </section>
                    <ReferralLink address={user.owner} />
                    <div className="[&>*]:min-w-fit grid grid-cols-2 max-lg:flex gap-6 max-lg:overflow-x-scroll data-scroller max-lg:pb-6">
                        <div className="dashboard-section gap-y-4">
                            <DashboardItem
                                name="Referred By"
                                data={addressToId(user.referrer)}
                                image="referrer"
                            />
                            <DashboardItem
                                name="Total Community"
                                data={totalUsers.toString()}
                                image="hand"
                            />
                        </div>
                        <div className="dashboard-section gap-y-4">
                            <DashboardItem
                                name="Upgrade Income"
                                data={amountToBNB(user.levelIncome)}
                                image="money"
                            />
                            <DashboardItem
                                name="Auto Upgrade Pool"
                                data={amountToBNB(user.autoUpgradeFunds)}
                                image="people"
                            />
                        </div>
                        <div className="dashboard-section gap-y-4">
                            <DashboardItem
                                name="Donation Level"
                                data={`Level ${user.donationLevel}`}
                                image="handshake"
                            />
                            <DashboardItem
                                name="Donation Received"
                                data={amountToBNB(user.donationsIncome)}
                                image="arrow-up"
                            />
                        </div>
                        <div className="dashboard-section gap-y-4">
                            <DashboardItem
                                name="Referral Income"
                                data={amountToBNB(user.referralIncome)}
                                image="new-person"
                            />
                            <DashboardItem
                                name="Matching Sponsor"
                                data={amountToBNB(
                                    user.referralIncome -
                                        user.directTeam *
                                            parseEther(
                                                levelPrices[0].toString()
                                            )
                                )}
                                image="layers"
                            />
                        </div>
                    </div>
                    <ClaimRoyalty
                        className="lg:hidden"
                        user={user}
                        fetchUser={fetchUser}
                    />
                </section>
            </div>
            <section className="max-lg:hidden w-full font-poppins dashboard-section-yellow-to-green">
                <div className="mb-6 flex items-center justify-between">
                    <h4 className="font-semibold">Level Upgrade</h4>
                    <Link className="font-light text-xs underline" href={"/"}>
                        View Upgrade Benefit
                    </Link>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <h3 className="text-xl">{levelNames[user.level]}</h3>
                        <h4 className="font-bold">
                            {amountToBNB(getTotalPrice(user.level))}
                        </h4>
                    </div>
                    <div className="flex items-center gap-x-3">
                        <button
                            className="yellow-button mt-3 font-semibold"
                            onClick={() => handleUpgrade(false)}
                        >
                            Upgrade
                        </button>
                    </div>
                </div>
            </section>
            <div className="flex max-lg:flex-col max-lg:[&>*]:w-full gap-6">
                <section className="w-2/5 dashboard-section-yellow-to-green">
                    <h4 className="font-semibold max-lg:mb-6">
                        Royalty Countdown
                    </h4>
                    <div className="h-full flex flex-col gap-y-3 items-center justify-center">
                        <h1 className="pl-3 pr-3 text-6xl font-bold color-text">
                            {royaltyTimeLeft}
                        </h1>
                        <h4>Until next royalty distribution</h4>
                    </div>
                </section>
                <section className="w-full dashboard-section-yellow-to-green">
                    <h4 className="font-semibold mb-3 max-lg:mb-6">
                        Royalty Distribution
                    </h4>
                    <section className="flex flex-wrap justify-center gap-4 max-w-[32rem] mx-auto">
                        {royalties.map(({ people, amount }, index) => (
                            <div
                                key={index}
                                className={`p-6 pt-10 pb-10 flex flex-col items-center justify-center gap-y-2 color-circle max-lg:w-32 max-lg:h-32 text-14px text-center ${
                                    index == 1 ? "mr-[1px]" : ""
                                }`}
                            >
                                <h5 className="font-bold">Level {index + 8}</h5>
                                <h5
                                    className={
                                        people <= 250
                                            ? "green-royalty-users"
                                            : people <= 500
                                            ? "yellow-royalty-users"
                                            : "red-royalty-users"
                                    }
                                >
                                    {people} Users
                                </h5>
                                <h5>{amountToBNB(amount, 5)}</h5>
                            </div>
                        ))}
                    </section>
                </section>
            </div>
            <section className="dashboard-section">
                <h3 className="text-lg font-semibold">Recent Activity</h3>
                {activities.map((data: any, index) => {
                    const type = data.newLevel ? "upgrade" : "referral";
                    return (
                        <div
                            key={data.timestamp}
                            className={`p-4 max-lg:pl-0 max-lg:pr-0 ${
                                index == activities.length - 1 ? "pb-0" : ""
                            } flex items-center gap-x-4`}
                        >
                            <Image
                                src={`/images/activity/${type}.svg`}
                                alt="activity"
                                width={40}
                                height={40}
                            />
                            <div className="w-full flex flex-col items-between">
                                <div className="flex items-center justify-between font-medium">
                                    <h4>
                                        {type == "upgrade"
                                            ? "Level Upgrade"
                                            : "New Referral"}
                                    </h4>
                                    <h5>
                                        {type == "referral"
                                            ? "0.0044"
                                            : amountToBNB(
                                                  getTotalPrice(
                                                      data.newLevel - 1
                                                  )
                                              )}
                                    </h5>
                                </div>
                                <div className="flex items-center justify-between text-14px">
                                    <h5>
                                        {type == "upgrade"
                                            ? `Upgraded to Level ${data.newLevel}`
                                            : `User ${data.referralId} joined`}
                                    </h5>
                                    <h4>{timePassed(data.timestamp)}</h4>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>
        </main>
    );
}

export default function Suspended() {
    return (
        <Suspense>
            <Dashboard />
        </Suspense>
    );
}
