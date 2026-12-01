'use strict';
importScripts('./tutor.js');
self.onmessage=({data})=>{
  ({s,possible,literalPossible,discards,lastSignal,relayTail,players,rules}=data);cached=null;postMessage(evaluate(true).rows)
 };
