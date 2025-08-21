import Container from "../components/Container";

export default function Profile() {
    return (
        <Container className="">

            <section className="flex flex-col">
                <div className="border-b-[1px] border-dashed border-b-[#CBCBCB] pb-6">
                    <div className="px-4 py-8 text-[1.8rem] text-[#111] bg-[var(--white-color)]">Account Settings</div>
                    <div className="flex gap-8 my-10 px-4">
                        <figure className="relative shrink-0">
                            <img className="w-[76px] h-[76px]" src="./src/assets/img.png" alt="hello" />
                            <span className="absolute bottom-3 right-2 w-6 h-6 
               before:content-[url('./assets/camera.png')] 
               before:block before:w-full before:h-full">
                            </span>
                        </figure>
                        <div>
                            <h3 className="text-[1.5rem] font-[500] text-[#111]">Marry Doe</h3>
                            <p className="text-[1.4rem] text-[#111] mt-1">Marry@Gmail.Com</p>
                        </div>

                    </div>
                    <p className="text-[1.4rem] px-8">
                        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
                    </p>

                </div>
                <div className="border-b-[1px] border-dashed border-b-[#CBCBCB] h-[400px]">

                </div>
            </section>
        </Container>
    )
}