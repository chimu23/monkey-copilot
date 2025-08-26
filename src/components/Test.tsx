import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Ref, useEffect, useImperativeHandle, useRef, useState } from "react"
import { createPortal } from "react-dom";

export default function () {
    // const [count, setCount] = useState(0);

    const re = useRef<HTMLButtonElement>(null)
    console.log('f1')

    useEffect(() => {
        console.log('xx')

        const fn = () => {

            re.current!.click()
            // setCount((count)=>count+1)
        }
        document.addEventListener('click', fn)
        return () => document.removeEventListener('click', fn)
    }, [])

    function onClick() {
        // console.log('f12')
        re.current!.click()
    }

    return <Dialog>
        <div>
            <button onClick={onClick}>button</button>
        </div>
        <DialogTrigger ref={re}>Open</DialogTrigger>
        <DialogContent className="">
            <DialogHeader>
                <DialogTitle>Are you absolutely sure?</DialogTitle>
                <DialogDescription >
                    This action cannot be undone. This will permanently delete your account
                    and remove your data from our servers.
                </DialogDescription>
            </DialogHeader>
        </DialogContent>
    </Dialog>
    // return <>
    //     <p>parent:{count}</p>
    //     <Count ref={re} onClick={()=>{
    //         console.log('Count click')
    //     }}></Count>
    // </>
}

function Count({ ref, ...args }: { ref: Ref<unknown> }) {
    const [count, setCount] = useState(0);
    useImperativeHandle(ref, () => ({
        click() {
            // console.log('click')
            // setCount(count + 1)
            args.onClick()
        }
    }))

    return createPortal(<div>{count}</div>, document.body)

}