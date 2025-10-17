import { useEffect, useState } from "react";
import appStateMachine from "../backend/statemachines.js";

export function useStateMachine() {
  const [state, setState] = useState(appStateMachine.getState());

  useEffect(() => {
    const listener = (newState: any) => {
      setState(newState);
    };
    const unsubscribe = appStateMachine.subscribe(listener);

    return () => unsubscribe();
  }, []);

  return {
    state,
    transition: appStateMachine.transitions,
  };
}
