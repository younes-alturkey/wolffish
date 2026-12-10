/**
 * Dev builds of React 19.2 log every component render to the Performance
 * timeline through performance.measure, each entry carrying a serialized diff
 * of the props that changed, and nothing ever clears them. A streaming turn
 * re-renders the chat ~200 times a second with the whole growing message in
 * those props: the renderer reached 3 GB in 80 seconds and died at around
 * three minutes, every time. React decides once, when react-dom is evaluated,
 * by looking for console.timeStamp — so this module must be imported before
 * react-dom, and taking that function away is the whole switch.
 */
if (import.meta.env.DEV) {
  ;(console as { timeStamp?: unknown }).timeStamp = undefined
}
