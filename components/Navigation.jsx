import Link from "next/link";

const Navigation = () => {
  return (
    <div className="grid grid-cols-2 gap-8 h-10 items-center px-10">
      <h1>Devon Logo</h1>
      <ul className="flex gap-8">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/about"}>About</Link>
        </li>
        <li>
          <Link href={"/service"}>Service</Link>
        </li>
        <li>
          <Link href={"/contact"}>Contact</Link>
        </li>
      </ul>
    </div>
  );
};

export default Navigation;
