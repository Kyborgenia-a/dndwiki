using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace saitynoi.Migrations
{
    /// <inheritdoc />
    public partial class WikiSeed : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "CreatedAt", "Description", "Name" },
                values: new object[] { 100, new DateTime(2026, 8, 10, 8, 0, 0, 0, DateTimeKind.Utc), "Oficiali pagrindinių D&D 5e taisyklių santrauka: būsenos, poilsis, koncentracija ir kita.", "Žaidimo taisyklės" });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Email", "PasswordHash", "Role", "UserName" },
                values: new object[] { 1000, new DateTime(2026, 8, 10, 8, 0, 0, 0, DateTimeKind.Utc), "wiki@dndforum.test", "AQAAAAIAAYagAAAAEAExJ2IcY14k14SZuYeASx7X90D14XY1S8xTOrUcyZLq/BDLPZP9Yd1R45UHspQWUQ==", "Member", "dnd_wiki" });

            migrationBuilder.InsertData(
                table: "Posts",
                columns: new[] { "Id", "AuthorId", "CategoryId", "Content", "CreatedAt", "Title" },
                values: new object[,]
                {
                    { 1001, 1000, 1, "Gyvybės kauliukas: d12. Pagrindinė savybė: Strength.\nĮgūdžių gynimai (saving throws): Strength ir Constitution.\n\nRage: bonus action metu barbaras įsiunta. Kol įsiutęs, jis atsparus bludgeoning, piercing ir slashing žalai, gauna papildomos žalos Strength atakoms ir turi advantage Strength patikrinimams bei gynimams. Įsiutęs negali burti ir išlaikyti koncentracijos.\nUnarmored Defense: be šarvų AC = 10 + Dexterity + Constitution modifikatoriai.\nWeapon Mastery: nuo 1 lygio išnaudoja dviejų ginklų meistriškumo savybes.\n2 lygis: Reckless Attack ir Danger Sense. 5 lygis: Extra Attack ir Fast Movement.\n\nSRD subklasė: Path of the Berserker – Frenzy prideda žalos per įsiūtį.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 0, 0, 0, DateTimeKind.Utc), "Barbaras (Barbarian)" },
                    { 1002, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Dexterity ir Charisma.\n\nBardic Inspiration: bonus action metu bardas duoda sąjungininkui įkvėpimo kauliuką (d6, vėliau d8–d12), kurį šis gali pridėti prie nepavykusio d20 metimo. Panaudojimų skaičius lygus Charisma modifikatoriui, atsistato po ilgojo poilsio (nuo 5 lygio – ir po trumpojo, Font of Inspiration).\nSpellcasting: bardas buria Charisma pagrindu, iš bardo burtų sąrašo.\n2 lygis: Expertise ir Jack of All Trades (pusė meistriškumo premijos neišmoktiems patikrinimams).\n\nSRD subklasė: College of Lore – papildomi įgūdžiai ir Cutting Words.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 10, 0, 0, DateTimeKind.Utc), "Bardas (Bard)" },
                    { 1003, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinė savybė: Wisdom.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nSpellcasting: dvasininkas ruošia burtus kiekvieną dieną iš viso dvasininko sąrašo, burtų savybė – Wisdom.\nDivine Order (1 lygis): Protector (sunkieji šarvai ir kariniai ginklai) arba Thaumaturge (papildomas cantrip ir premija Religion/Arcana).\nChannel Divinity (2 lygis): Divine Spark (gydo arba žaloja) ir Turn Undead.\n5 lygis: Sear Undead.\n\nSRD subklasė: Life Domain – stipresnis gydymas (Disciple of Life).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 20, 0, 0, DateTimeKind.Utc), "Dvasininkas (Cleric)" },
                    { 1004, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinė savybė: Wisdom.\nĮgūdžių gynimai: Intelligence ir Wisdom.\n\nDruidic: slaptoji druidų kalba. Primal Order: Magician (papildomas cantrip) arba Warden (kariniai ginklai ir vidutiniai šarvai).\nSpellcasting: burtai ruošiami iš druido sąrašo, burtų savybė – Wisdom.\nWild Shape (2 lygis): druidas pasiverčia gyvūnu; formos ribojamos pagal Challenge Rating ir lygį. Pasivertęs gauna laikinų gyvybės taškų.\nWild Companion: Wild Shape panaudojimu galima iškviesti Find Familiar.\n\nSRD subklasė: Circle of the Land.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 30, 0, 0, DateTimeKind.Utc), "Druidas (Druid)" },
                    { 1005, 1000, 1, "Gyvybės kauliukas: d10. Pagrindinė savybė: Strength arba Dexterity.\nĮgūdžių gynimai: Strength ir Constitution.\n\nFighting Style: pasirenkamas kovos stilius (pvz., Defense, Archery, Great Weapon Fighting).\nSecond Wind: bonus action metu atgauna 1d10 + kario lygis gyvybės taškų.\nWeapon Mastery: meistriškumo savybės trims ginklams.\nAction Surge (2 lygis): vieną kartą per poilsį gauna papildomą veiksmą.\nTactical Mind (2 lygis) ir Extra Attack (5 lygis).\n\nSRD subklasė: Champion – kritinis smūgis jau nuo 19 metimo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 40, 0, 0, DateTimeKind.Utc), "Karys (Fighter)" },
                    { 1006, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinės savybės: Dexterity ir Wisdom.\nĮgūdžių gynimai: Strength ir Dexterity.\n\nMartial Arts: smūgiai be ginklo ir vienuolio ginklais naudoja Dexterity, žalai metamas Martial Arts kauliukas, o bonus action metu galima smogti dar kartą.\nUnarmored Defense: AC = 10 + Dexterity + Wisdom modifikatoriai.\nMonk's Focus (2 lygis): Focus Points, už kuriuos daromi Flurry of Blows, Patient Defense ir Step of the Wind.\n5 lygis: Extra Attack ir Stunning Strike.\n\nSRD subklasė: Warrior of the Open Hand.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 8, 50, 0, 0, DateTimeKind.Utc), "Vienuolis (Monk)" },
                    { 1007, 1000, 1, "Gyvybės kauliukas: d10. Pagrindinės savybės: Strength ir Charisma.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nLay on Hands: gydymo taškų rezervas lygus 5 × paladino lygis, atsistato po ilgojo poilsio.\nSpellcasting nuo 1 lygio, burtų savybė – Charisma.\nPaladin's Smite (2 lygis): Divine Smite burtas visada paruoštas; po pataikymo jis prideda radiant žalos.\nChannel Divinity (3 lygis) ir Extra Attack (5 lygis). 6 lygis: Aura of Protection – sąjungininkai šalia prideda paladino Charisma modifikatorių prie gynimų.\n\nSRD subklasė: Oath of Devotion.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 0, 0, 0, DateTimeKind.Utc), "Paladinas (Paladin)" },
                    { 1008, 1000, 1, "Gyvybės kauliukas: d10. Pagrindinės savybės: Dexterity ir Wisdom.\nĮgūdžių gynimai: Strength ir Dexterity.\n\nFavored Enemy: Hunter's Mark visada paruoštas ir kelis kartus per ilgąjį poilsį buriamas be burtų vietos.\nSpellcasting nuo 1 lygio, burtų savybė – Wisdom. Weapon Mastery dviem ginklams.\n2 lygis: Deft Explorer ir Fighting Style. 5 lygis: Extra Attack.\n\nSRD subklasė: Hunter – Hunter's Lore ir Hunter's Prey.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 10, 0, 0, DateTimeKind.Utc), "Klajūnas (Ranger)" },
                    { 1009, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinė savybė: Dexterity.\nĮgūdžių gynimai: Dexterity ir Intelligence.\n\nSneak Attack: kartą per ėjimą papildoma žala (1d6, didėja su lygiu), jei ataka turi advantage arba šalia taikinio yra sąjungininkas. Reikia finesse arba nuotolinio ginklo.\nExpertise: dvigubas meistriškumas dviem įgūdžiams. Thieves' Cant – slapta kalba.\nCunning Action (2 lygis): Dash, Disengage arba Hide kaip bonus action.\n5 lygis: Cunning Strike ir Uncanny Dodge.\n\nSRD subklasė: Thief – Fast Hands ir Second-Story Work.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 20, 0, 0, DateTimeKind.Utc), "Nesąžiningasis (Rogue)" },
                    { 1010, 1000, 1, "Gyvybės kauliukas: d6. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Constitution ir Charisma.\n\nSpellcasting: magija įgimta, burtų savybė – Charisma.\nInnate Sorcery: bonus action metu minutę padidina burtų DC ir gauna advantage burtų atakoms.\nFont of Magic (2 lygis): Sorcery Points, kuriuos galima keisti į burtų vietas ir atvirkščiai.\nMetamagic (2 lygis): burtų keitimas, pvz., Quickened, Twinned, Subtle.\n\nSRD subklasė: Draconic Sorcery.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 30, 0, 0, DateTimeKind.Utc), "Burtininkas iš prigimties (Sorcerer)" },
                    { 1011, 1000, 1, "Gyvybės kauliukas: d8. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nPact Magic: nedaug burtų vietų, bet visos aukščiausio pasiekiamo lygio ir atsistato po trumpojo poilsio.\nEldritch Invocations: nuo 1 lygio pasirenkami pakto patobulinimai (pvz., Agonizing Blast, Pact of the Blade).\nMagical Cunning (2 lygis): ritualu atgauna dalį pakto burtų vietų.\n\nSRD subklasė: Fiend Patron – Dark One's Blessing duoda laikinų gyvybės taškų nugalėjus priešą.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 40, 0, 0, DateTimeKind.Utc), "Raganius (Warlock)" },
                    { 1012, 1000, 1, "Gyvybės kauliukas: d6. Pagrindinė savybė: Intelligence.\nĮgūdžių gynimai: Intelligence ir Wisdom.\n\nSpellcasting: burtai užrašyti burtų knygoje; kasdien ruošiama jų dalis, burtų savybė – Intelligence.\nRitual Adept: ritualinius burtus iš knygos galima burti jų neparuošus.\nArcane Recovery: kartą per dieną po trumpojo poilsio atgaunamos burtų vietos, kurių bendras lygis ne didesnis nei pusė mago lygio.\nScholar (2 lygis): Expertise viename žinių įgūdyje.\n\nSRD subklasė: Evoker – Potent Cantrip ir Sculpt Spells.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 9, 50, 0, 0, DateTimeKind.Utc), "Magas (Wizard)" },
                    { 1013, 1000, 2, "Dydis: Medium. Greitis: 30 pėdų.\n\nDraconic Ancestry: pasirinktas drakono tipas nusako kvėpavimo ir atsparumo žalos rūšį.\nBreath Weapon: vietoje vienos atakos – 15 pėdų kūgis arba 30 pėdų linija, Dexterity gynimas, 1d10 žalos (didėja su lygiu).\nDamage Resistance: atsparumas savo protėvio žalos rūšiai. Darkvision 60 pėdų.\nDraconic Flight (5 lygis): trumpam išskleidžia sparnus ir skrenda.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 0, 0, 0, DateTimeKind.Utc), "Drakonkilmis (Dragonborn)" },
                    { 1014, 1000, 2, "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision: 120 pėdų.\nDwarven Resilience: atsparumas poison žalai ir advantage gynimams nuo Poisoned būsenos.\nDwarven Toughness: +1 maksimalus gyvybės taškas kiekvienam lygiui.\nStonecunning: bonus action metu gauna Tremorsense ant akmens paviršių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 10, 0, 0, DateTimeKind.Utc), "Nykštukas (Dwarf)" },
                    { 1015, 1000, 2, "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų. Fey Ancestry: advantage gynimams nuo Charmed.\nKeen Senses: meistriškumas Insight, Perception arba Survival.\nTrance: ilgajam poilsiui pakanka 4 valandų meditacijos.\nElven Lineage: Drow, High Elf arba Wood Elf – kiekviena giminė duoda savų burtų ir savybių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 20, 0, 0, DateTimeKind.Utc), "Elfas (Elf)" },
                    { 1016, 1000, 2, "Dydis: Small. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų.\nGnomish Cunning: advantage Intelligence, Wisdom ir Charisma gynimams.\nGnomish Lineage: Forest Gnome (Minor Illusion, Speak with Animals) arba Rock Gnome (Mending, Prestidigitation, mechaniniai žaislai).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 30, 0, 0, DateTimeKind.Utc), "Gnomas (Gnome)" },
                    { 1017, 1000, 2, "Dydis: Medium. Greitis: 35 pėdos.\n\nGiant Ancestry: pasirenkama milžinų giminės dovana (pvz., Stone's Endurance ar Fire's Burn).\nPowerful Build: advantage išsilaisvinti iš Grappled, keliamoji galia skaičiuojama kaip didesnio dydžio būtybės.\nLarge Form (5 lygis): trumpam tampa Large dydžio.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 40, 0, 0, DateTimeKind.Utc), "Goliatas (Goliath)" },
                    { 1018, 1000, 2, "Dydis: Small. Greitis: 30 pėdų.\n\nBrave: advantage gynimams nuo Frightened.\nHalfling Nimbleness: gali judėti per didesnių būtybių užimamą vietą.\nLuck: išmetus 1 ant d20 testo, metimą galima permesti.\nNaturally Stealthy: gali slėptis už didesnės būtybės.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 10, 50, 0, 0, DateTimeKind.Utc), "Pusūgis (Halfling)" },
                    { 1019, 1000, 2, "Dydis: Medium arba Small. Greitis: 30 pėdų.\n\nResourceful: po kiekvieno ilgojo poilsio gauna Heroic Inspiration.\nSkillful: meistriškumas vienam papildomam įgūdžiui.\nVersatile: papildomas Origin feat (pvz., Skilled, Alert).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 0, 0, 0, DateTimeKind.Utc), "Žmogus (Human)" },
                    { 1020, 1000, 2, "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision 120 pėdų.\nAdrenaline Rush: Dash kaip bonus action ir laikinų gyvybės taškų, lygių meistriškumo premijai.\nRelentless Endurance: kartą per ilgąjį poilsį, kritus iki 0 gyvybės taškų, lieka 1 gyvybės taškas.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 10, 0, 0, DateTimeKind.Utc), "Orkas (Orc)" },
                    { 1021, 1000, 2, "Dydis: Medium arba Small. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų.\nFiendish Legacy: Abyssal, Chthonic arba Infernal – nusako atsparumą ir įgimtus burtus.\nOtherworldly Presence: žino Thaumaturgy cantrip.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 20, 0, 0, DateTimeKind.Utc), "Velniakilmis (Tiefling)" },
                    { 1022, 1000, 5, "Mokykla: Evocation. Atstumas: 120 pėdų. Veiksmas: Action.\n\nNuotolinė burtų ataka, 1d10 fire žalos. Nedėvimi ir nelaikomi degūs daiktai užsidega.\nŽala didėja 5, 11 ir 17 lygiais (2d10, 3d10, 4d10).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 30, 0, 0, DateTimeKind.Utc), "Fire Bolt (cantrip)" },
                    { 1023, 1000, 5, "Mokykla: Evocation. Atstumas: 120 pėdų. Veiksmas: Action.\n\nSpindulys daro 1d10 force žalos. 5, 11 ir 17 lygiais atsiranda papildomi spinduliai, kuriuos galima nukreipti į skirtingus taikinius.\nDažnai derinamas su raganiaus Agonizing Blast invokacija.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 40, 0, 0, DateTimeKind.Utc), "Eldritch Blast (cantrip)" },
                    { 1024, 1000, 5, "Mokykla: Evocation. Atstumas: 120 pėdų.\n\nTrys strėlės, kiekviena automatiškai pataiko ir daro 1d4 + 1 force žalos.\nDidesnio lygio vieta prideda po vieną strėlę.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 11, 50, 0, 0, DateTimeKind.Utc), "Magic Missile (1 lygis)" },
                    { 1025, 1000, 5, "Mokykla: Abjuration. Veiksmas: Reaction, kai į tave pataikoma arba esi Magic Missile taikinys.\n\nIki tavo kito ėjimo pradžios +5 AC (įskaitant prieš ataką, kuri sukėlė reakciją), o Magic Missile tavęs nežaloja.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 0, 0, 0, DateTimeKind.Utc), "Shield (1 lygis)" },
                    { 1026, 1000, 5, "Mokykla: Abjuration. Atstumas: Touch.\n\nPaliesta būtybė atgauna 2d8 + burtų savybės modifikatorius gyvybės taškų.\nKiekvienas aukštesnis burtų vietos lygis prideda 2d8.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 10, 0, 0, DateTimeKind.Utc), "Cure Wounds (1 lygis)" },
                    { 1027, 1000, 5, "Mokykla: Abjuration. Atstumas: 60 pėdų. Veiksmas: Bonus Action.\n\nMatoma būtybė atgauna 2d4 + burtų savybės modifikatorius gyvybės taškų.\nPatogus pakelti kritusį sąjungininką neprarandant veiksmo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 20, 0, 0, DateTimeKind.Utc), "Healing Word (1 lygis)" },
                    { 1028, 1000, 5, "Mokykla: Enchantment. Trukmė: koncentracija, iki 1 minutės.\n\nIki trijų būtybių prie atakų ir gynimų metimų prideda 1d4.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 30, 0, 0, DateTimeKind.Utc), "Bless (1 lygis)" },
                    { 1029, 1000, 5, "Mokykla: Divination. Trukmė: koncentracija, iki 10 minučių.\n\n30 pėdų spinduliu jauti magiją, matai aurą aplink magiškus objektus ir sužinai jų magijos mokyklą.\nKaip ritualas buriamas be burtų vietos (užtrunka 10 minučių ilgiau).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 40, 0, 0, DateTimeKind.Utc), "Detect Magic (1 lygis, ritualas)" },
                    { 1030, 1000, 5, "Mokykla: Conjuration. Veiksmas: Bonus Action.\n\nTeleportuojiesi iki 30 pėdų į matomą neužimtą vietą. Komponentas – tik žodinis.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 12, 50, 0, 0, DateTimeKind.Utc), "Misty Step (2 lygis)" },
                    { 1031, 1000, 5, "Mokykla: Enchantment. Atstumas: 60 pėdų. Trukmė: koncentracija, iki 1 minutės.\n\nHumanoidas daro Wisdom gynimą; nepavykus jis yra Paralyzed. Kiekvieno savo ėjimo pabaigoje jis kartoja gynimą.\nAukštesnio lygio vieta leidžia pasirinkti papildomų taikinių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 0, 0, 0, DateTimeKind.Utc), "Hold Person (2 lygis)" },
                    { 1032, 1000, 5, "Mokykla: Abjuration. Atstumas: 60 pėdų. Veiksmas: Reaction, kai matoma būtybė buria burtą.\n\nBurtininkas daro Constitution gynimą; nepavykus burtas nepavyksta, o jo burtų vieta neišnaudojama.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 10, 0, 0, DateTimeKind.Utc), "Counterspell (3 lygis)" },
                    { 1033, 1000, 5, "Mokykla: Transmutation. Trukmė: koncentracija, iki 1 minutės.\n\nTaikinys gauna +2 AC, advantage Dexterity gynimams, dvigubą greitį ir papildomą ribotą veiksmą (viena ataka, Dash, Disengage, Hide arba Utilize).\nBurtui baigusis taikinys vieną ėjimą negali judėti ir veikti.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 20, 0, 0, DateTimeKind.Utc), "Haste (3 lygis)" },
                    { 1034, 1000, 5, "Mokykla: Necromancy. Atstumas: Touch. Komponentas: deimantas, vertas 300+ gp, sunaudojamas.\n\nBūtybė, mirusi ne anksčiau nei prieš minutę, atgyja su 1 gyvybės tašku. Neveikia mirus nuo senatvės ir neatkuria trūkstamų kūno dalių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 30, 0, 0, DateTimeKind.Utc), "Revivify (3 lygis)" },
                    { 1035, 1000, 100, "Turint advantage metami du d20 ir imamas didesnis rezultatas, turint disadvantage – mažesnis.\nKeli advantage šaltiniai nesusideda. Jei yra ir advantage, ir disadvantage, jie panaikina vienas kitą ir metamas vienas d20.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 40, 0, 0, DateTimeKind.Utc), "Advantage ir Disadvantage" },
                    { 1036, 1000, 100, "Kai kurie burtai išlieka tik tol, kol burtininkas koncentruojasi. Vienu metu galima koncentruotis tik į vieną burtą.\nGavus žalos daromas Constitution gynimas: DC 10 arba pusė gautos žalos (imamas didesnis, ne daugiau nei 30). Nepavykus koncentracija nutrūksta.\nKoncentracija taip pat nutrūksta tapus Incapacitated arba mirus.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 13, 50, 0, 0, DateTimeKind.Utc), "Koncentracija" },
                    { 1037, 1000, 100, "Trumpasis poilsis (Short Rest): bent 1 valanda. Galima išleisti Hit Dice ir atgauti gyvybės taškų.\nIlgasis poilsis (Long Rest): bent 8 valandos, iš jų ne daugiau kaip 2 budint. Atgaunami visi gyvybės taškai ir visi išleisti Hit Dice, sumažėja Exhaustion lygis.\nJei poilsį nutraukia bent valandą trunkanti įtempta veikla (kova, žygis, burtai), jį reikia pradėti iš naujo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 14, 0, 0, 0, DateTimeKind.Utc), "Trumpasis ir ilgasis poilsis" },
                    { 1038, 1000, 100, "Kritus iki 0 gyvybės taškų, kiekvieno ėjimo pradžioje metamas d20 be modifikatorių.\n10 ir daugiau – sėkmė, mažiau – nesėkmė. Trys sėkmės – būtybė stabilizuojasi, trys nesėkmės – miršta.\nIšmetus 1 skaičiuojamos dvi nesėkmės, išmetus 20 – atgaunamas 1 gyvybės taškas.\nŽala esant 0 gyvybės taškų prideda nesėkmę (kritinis smūgis – dvi).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 14, 10, 0, 0, DateTimeKind.Utc), "Mirties gynimai (Death Saving Throws)" },
                    { 1039, 1000, 100, "Išsekimas turi lygius nuo 1 iki 6.\nKiekvienas lygis mažina visus d20 testus 2 × lygis ir greitį 5 × lygis pėdų.\nPasiekus 6 lygį būtybė miršta. Ilgasis poilsis sumažina išsekimą vienu lygiu.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 14, 20, 0, 0, DateTimeKind.Utc), "Išsekimas (Exhaustion)" },
                    { 1040, 1000, 100, "Half Cover: +2 prie AC ir Dexterity gynimų (pvz., žemas mūras, kita būtybė).\nThree-Quarters Cover: +5 prie AC ir Dexterity gynimų.\nTotal Cover: taikinio negalima tiesiogiai pasiekti atakomis ar burtais.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 14, 30, 0, 0, DateTimeKind.Utc), "Priedanga (Cover)" },
                    { 1041, 1000, 100, "Blinded, Charmed, Deafened, Exhaustion, Frightened, Grappled, Incapacitated, Invisible, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned, Unconscious.\n\nDažniausios: Prone – atakos artimu atstumu prieš tave turi advantage, nuotolinės – disadvantage. Restrained – greitis 0, tavo atakos su disadvantage, prieš tave – su advantage. Paralyzed ir Unconscious – artimos atakos, kurios pataiko, yra kritinės.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai.", new DateTime(2026, 8, 10, 14, 40, 0, 0, DateTimeKind.Utc), "Būsenos (Conditions)" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1001);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1002);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1003);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1004);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1005);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1006);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1007);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1008);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1009);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1010);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1011);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1012);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1013);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1014);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1015);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1016);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1017);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1018);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1019);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1020);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1021);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1022);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1023);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1024);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1025);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1026);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1027);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1028);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1029);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1030);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1031);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1032);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1033);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1034);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1035);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1036);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1037);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1038);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1039);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1040);

            migrationBuilder.DeleteData(
                table: "Posts",
                keyColumn: "Id",
                keyValue: 1041);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 100);

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: 1000);
        }
    }
}
