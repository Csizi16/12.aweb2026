# Karácsonyfadíszítő
Nyisd meg az index.html fájlt a böngészőben! A fa hat ágán egy-egy szaggatott kör mutatja, hová kerülhet gömb. Készíts olyan oldalt, ahol a látogató maga választja ki a gömbök színét, és felkapcsolhatja a fényfüzért.

1. **HTML – töltsd meg a díszesdobozt!** A megjelölt helyre készíts egy „A gömb színe” feliratú label elemet és hozzá egy szin azonosítójú select elemet. Kösd össze őket a for attribútummal. A három option felirata és értéke legyen Rubinpiros (#d84651), Arany (#ecb643) és Jégkék (#63bdeb). Alájuk tegyél egy kapcsolo azonosítójú gombot „Fényfüzér bekapcsolása” felirattal.
2. **CSS – rendezd el a műhelyt!** A .muhely tárolóban használj Flexboxot. Nagy képernyőn kerüljön egymás mellé a fa és a díszesdoboz, függőlegesen középre igazítva. Közöttük legyen 24 px hely. A teljes sort igazítsd középre, és engedélyezd a sortörést, hogy keskeny ablakban is elférjenek.
3. **JS – keresd meg az elemeket!** Tárold változókban a színválasztót, a fát és a kapcsolót. A hat .hely osztályú gombot együtt kérd le a querySelectorAll segítségével.
4. **JS – akaszd fel a gömböket!** Járd be a díszhelyeket forEach segítségével. Mindegyikhez adj click eseménykezelőt. Kattintáskor olvasd ki a lista aktuális value értékét, és állítsd be a megnyomott gomb háttérszínét (style.backgroundColor). Add hozzá a disz osztályt is, ettől lesz fényes a gömb. Ha egy már feldíszített helyre kattintasz, kapja meg az új színt.
5. **JS – kapcsold fel a fényeket!** A kapcsolóra kattintva a fa kapja meg a vilagit osztályt, újabb kattintásra pedig veszítse el. Használd a classList.toggle metódust. A gomb mindig a következő műveletet jelezze: „Fényfüzér kikapcsolása” vagy „Fényfüzér bekapcsolása”.

## Próbáld ki!
- Tegyél egy piros gömböt a felső ágra. Válassz arany színt. A felső gömb addig maradjon piros, amíg újra rá nem kattintasz.
- Tegyél arany gömböt az egyik alsó ágra, majd színezd át jégkékre. Csak ez az egy gömb változzon meg.
- Kapcsold be, majd ki a fényfüzért. A gömbök mindkét kattintás után őrizzék meg a színüket.
- Keskenyítsd a böngészőablakot. A díszesdoboz kerüljön a fa alá.
