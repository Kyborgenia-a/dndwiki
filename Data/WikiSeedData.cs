using DndForum.Auth;
using DndForum.Models;
using Microsoft.EntityFrameworkCore;

namespace DndForum.Data;

// Reference entries ("wiki") written in our own words from the D&D System Reference Document 5.2.1,
// which Wizards of the Coast publishes under CC-BY-4.0. They use the existing tables only:
// the author is a system account, which the UI shows as official information instead of a member.
public static class WikiSeedData
{
    // High IDs keep the reference data clear of rows that members create through the API.
    public const int SystemUserId = 1000;
    public const string SystemUserName = "dnd_wiki";
    private const int RulesCategoryId = 100;

    private const int ClassesCategoryId = 1;
    private const int RacesCategoryId = 2;
    private const int SpellsCategoryId = 5;

    public static void Apply(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasData(SystemUser());
        modelBuilder.Entity<Category>().HasData(RulesCategory());
        modelBuilder.Entity<Post>().HasData(Posts());
    }

    private static DateTime Utc(int month, int day, int hour, int minute) =>
        new(2026, month, day, hour, minute, 0, DateTimeKind.Utc);

    // The hash belongs to a random password that was thrown away, so nobody can sign in as this account.
    private static User SystemUser() => new()
    {
        Id = SystemUserId,
        UserName = SystemUserName,
        Email = "wiki@dndforum.test",
        Role = Roles.Member,
        CreatedAt = Utc(8, 10, 8, 0),
        PasswordHash = "AQAAAAIAAYagAAAAEAExJ2IcY14k14SZuYeASx7X90D14XY1S8xTOrUcyZLq/BDLPZP9Yd1R45UHspQWUQ=="
    };

    private static Category RulesCategory() => new()
    {
        Id = RulesCategoryId,
        Name = "Žaidimo taisyklės",
        Description = "Oficiali pagrindinių D&D 5e taisyklių santrauka: būsenos, poilsis, koncentracija ir kita.",
        CreatedAt = Utc(8, 10, 8, 0)
    };

    private static Post[] Posts() =>
    [
        new() { Id = 1001, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Barbaras (Barbarian)", CreatedAt = Utc(8, 10, 8, 0),
            Content = "Gyvybės kauliukas: d12. Pagrindinė savybė: Strength.\nĮgūdžių gynimai (saving throws): Strength ir Constitution.\n\nRage: bonus action metu barbaras įsiunta. Kol įsiutęs, jis atsparus bludgeoning, piercing ir slashing žalai, gauna papildomos žalos Strength atakoms ir turi advantage Strength patikrinimams bei gynimams. Įsiutęs negali burti ir išlaikyti koncentracijos.\nUnarmored Defense: be šarvų AC = 10 + Dexterity + Constitution modifikatoriai.\nWeapon Mastery: nuo 1 lygio išnaudoja dviejų ginklų meistriškumo savybes.\n2 lygis: Reckless Attack ir Danger Sense. 5 lygis: Extra Attack ir Fast Movement.\n\nSRD subklasė: Path of the Berserker – Frenzy prideda žalos per įsiūtį.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1002, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Bardas (Bard)", CreatedAt = Utc(8, 10, 8, 10),
            Content = "Gyvybės kauliukas: d8. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Dexterity ir Charisma.\n\nBardic Inspiration: bonus action metu bardas duoda sąjungininkui įkvėpimo kauliuką (d6, vėliau d8–d12), kurį šis gali pridėti prie nepavykusio d20 metimo. Panaudojimų skaičius lygus Charisma modifikatoriui, atsistato po ilgojo poilsio (nuo 5 lygio – ir po trumpojo, Font of Inspiration).\nSpellcasting: bardas buria Charisma pagrindu, iš bardo burtų sąrašo.\n2 lygis: Expertise ir Jack of All Trades (pusė meistriškumo premijos neišmoktiems patikrinimams).\n\nSRD subklasė: College of Lore – papildomi įgūdžiai ir Cutting Words.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1003, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Dvasininkas (Cleric)", CreatedAt = Utc(8, 10, 8, 20),
            Content = "Gyvybės kauliukas: d8. Pagrindinė savybė: Wisdom.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nSpellcasting: dvasininkas ruošia burtus kiekvieną dieną iš viso dvasininko sąrašo, burtų savybė – Wisdom.\nDivine Order (1 lygis): Protector (sunkieji šarvai ir kariniai ginklai) arba Thaumaturge (papildomas cantrip ir premija Religion/Arcana).\nChannel Divinity (2 lygis): Divine Spark (gydo arba žaloja) ir Turn Undead.\n5 lygis: Sear Undead.\n\nSRD subklasė: Life Domain – stipresnis gydymas (Disciple of Life).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1004, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Druidas (Druid)", CreatedAt = Utc(8, 10, 8, 30),
            Content = "Gyvybės kauliukas: d8. Pagrindinė savybė: Wisdom.\nĮgūdžių gynimai: Intelligence ir Wisdom.\n\nDruidic: slaptoji druidų kalba. Primal Order: Magician (papildomas cantrip) arba Warden (kariniai ginklai ir vidutiniai šarvai).\nSpellcasting: burtai ruošiami iš druido sąrašo, burtų savybė – Wisdom.\nWild Shape (2 lygis): druidas pasiverčia gyvūnu; formos ribojamos pagal Challenge Rating ir lygį. Pasivertęs gauna laikinų gyvybės taškų.\nWild Companion: Wild Shape panaudojimu galima iškviesti Find Familiar.\n\nSRD subklasė: Circle of the Land.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1005, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Karys (Fighter)", CreatedAt = Utc(8, 10, 8, 40),
            Content = "Gyvybės kauliukas: d10. Pagrindinė savybė: Strength arba Dexterity.\nĮgūdžių gynimai: Strength ir Constitution.\n\nFighting Style: pasirenkamas kovos stilius (pvz., Defense, Archery, Great Weapon Fighting).\nSecond Wind: bonus action metu atgauna 1d10 + kario lygis gyvybės taškų.\nWeapon Mastery: meistriškumo savybės trims ginklams.\nAction Surge (2 lygis): vieną kartą per poilsį gauna papildomą veiksmą.\nTactical Mind (2 lygis) ir Extra Attack (5 lygis).\n\nSRD subklasė: Champion – kritinis smūgis jau nuo 19 metimo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1006, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Vienuolis (Monk)", CreatedAt = Utc(8, 10, 8, 50),
            Content = "Gyvybės kauliukas: d8. Pagrindinės savybės: Dexterity ir Wisdom.\nĮgūdžių gynimai: Strength ir Dexterity.\n\nMartial Arts: smūgiai be ginklo ir vienuolio ginklais naudoja Dexterity, žalai metamas Martial Arts kauliukas, o bonus action metu galima smogti dar kartą.\nUnarmored Defense: AC = 10 + Dexterity + Wisdom modifikatoriai.\nMonk's Focus (2 lygis): Focus Points, už kuriuos daromi Flurry of Blows, Patient Defense ir Step of the Wind.\n5 lygis: Extra Attack ir Stunning Strike.\n\nSRD subklasė: Warrior of the Open Hand.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1007, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Paladinas (Paladin)", CreatedAt = Utc(8, 10, 9, 0),
            Content = "Gyvybės kauliukas: d10. Pagrindinės savybės: Strength ir Charisma.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nLay on Hands: gydymo taškų rezervas lygus 5 × paladino lygis, atsistato po ilgojo poilsio.\nSpellcasting nuo 1 lygio, burtų savybė – Charisma.\nPaladin's Smite (2 lygis): Divine Smite burtas visada paruoštas; po pataikymo jis prideda radiant žalos.\nChannel Divinity (3 lygis) ir Extra Attack (5 lygis). 6 lygis: Aura of Protection – sąjungininkai šalia prideda paladino Charisma modifikatorių prie gynimų.\n\nSRD subklasė: Oath of Devotion.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1008, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Klajūnas (Ranger)", CreatedAt = Utc(8, 10, 9, 10),
            Content = "Gyvybės kauliukas: d10. Pagrindinės savybės: Dexterity ir Wisdom.\nĮgūdžių gynimai: Strength ir Dexterity.\n\nFavored Enemy: Hunter's Mark visada paruoštas ir kelis kartus per ilgąjį poilsį buriamas be burtų vietos.\nSpellcasting nuo 1 lygio, burtų savybė – Wisdom. Weapon Mastery dviem ginklams.\n2 lygis: Deft Explorer ir Fighting Style. 5 lygis: Extra Attack.\n\nSRD subklasė: Hunter – Hunter's Lore ir Hunter's Prey.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1009, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Nesąžiningasis (Rogue)", CreatedAt = Utc(8, 10, 9, 20),
            Content = "Gyvybės kauliukas: d8. Pagrindinė savybė: Dexterity.\nĮgūdžių gynimai: Dexterity ir Intelligence.\n\nSneak Attack: kartą per ėjimą papildoma žala (1d6, didėja su lygiu), jei ataka turi advantage arba šalia taikinio yra sąjungininkas. Reikia finesse arba nuotolinio ginklo.\nExpertise: dvigubas meistriškumas dviem įgūdžiams. Thieves' Cant – slapta kalba.\nCunning Action (2 lygis): Dash, Disengage arba Hide kaip bonus action.\n5 lygis: Cunning Strike ir Uncanny Dodge.\n\nSRD subklasė: Thief – Fast Hands ir Second-Story Work.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1010, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Burtininkas iš prigimties (Sorcerer)", CreatedAt = Utc(8, 10, 9, 30),
            Content = "Gyvybės kauliukas: d6. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Constitution ir Charisma.\n\nSpellcasting: magija įgimta, burtų savybė – Charisma.\nInnate Sorcery: bonus action metu minutę padidina burtų DC ir gauna advantage burtų atakoms.\nFont of Magic (2 lygis): Sorcery Points, kuriuos galima keisti į burtų vietas ir atvirkščiai.\nMetamagic (2 lygis): burtų keitimas, pvz., Quickened, Twinned, Subtle.\n\nSRD subklasė: Draconic Sorcery.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1011, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Raganius (Warlock)", CreatedAt = Utc(8, 10, 9, 40),
            Content = "Gyvybės kauliukas: d8. Pagrindinė savybė: Charisma.\nĮgūdžių gynimai: Wisdom ir Charisma.\n\nPact Magic: nedaug burtų vietų, bet visos aukščiausio pasiekiamo lygio ir atsistato po trumpojo poilsio.\nEldritch Invocations: nuo 1 lygio pasirenkami pakto patobulinimai (pvz., Agonizing Blast, Pact of the Blade).\nMagical Cunning (2 lygis): ritualu atgauna dalį pakto burtų vietų.\n\nSRD subklasė: Fiend Patron – Dark One's Blessing duoda laikinų gyvybės taškų nugalėjus priešą.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1012, AuthorId = SystemUserId, CategoryId = ClassesCategoryId, Title = "Magas (Wizard)", CreatedAt = Utc(8, 10, 9, 50),
            Content = "Gyvybės kauliukas: d6. Pagrindinė savybė: Intelligence.\nĮgūdžių gynimai: Intelligence ir Wisdom.\n\nSpellcasting: burtai užrašyti burtų knygoje; kasdien ruošiama jų dalis, burtų savybė – Intelligence.\nRitual Adept: ritualinius burtus iš knygos galima burti jų neparuošus.\nArcane Recovery: kartą per dieną po trumpojo poilsio atgaunamos burtų vietos, kurių bendras lygis ne didesnis nei pusė mago lygio.\nScholar (2 lygis): Expertise viename žinių įgūdyje.\n\nSRD subklasė: Evoker – Potent Cantrip ir Sculpt Spells.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1013, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Drakonkilmis (Dragonborn)", CreatedAt = Utc(8, 10, 10, 0),
            Content = "Dydis: Medium. Greitis: 30 pėdų.\n\nDraconic Ancestry: pasirinktas drakono tipas nusako kvėpavimo ir atsparumo žalos rūšį.\nBreath Weapon: vietoje vienos atakos – 15 pėdų kūgis arba 30 pėdų linija, Dexterity gynimas, 1d10 žalos (didėja su lygiu).\nDamage Resistance: atsparumas savo protėvio žalos rūšiai. Darkvision 60 pėdų.\nDraconic Flight (5 lygis): trumpam išskleidžia sparnus ir skrenda.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1014, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Nykštukas (Dwarf)", CreatedAt = Utc(8, 10, 10, 10),
            Content = "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision: 120 pėdų.\nDwarven Resilience: atsparumas poison žalai ir advantage gynimams nuo Poisoned būsenos.\nDwarven Toughness: +1 maksimalus gyvybės taškas kiekvienam lygiui.\nStonecunning: bonus action metu gauna Tremorsense ant akmens paviršių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1015, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Elfas (Elf)", CreatedAt = Utc(8, 10, 10, 20),
            Content = "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų. Fey Ancestry: advantage gynimams nuo Charmed.\nKeen Senses: meistriškumas Insight, Perception arba Survival.\nTrance: ilgajam poilsiui pakanka 4 valandų meditacijos.\nElven Lineage: Drow, High Elf arba Wood Elf – kiekviena giminė duoda savų burtų ir savybių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1016, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Gnomas (Gnome)", CreatedAt = Utc(8, 10, 10, 30),
            Content = "Dydis: Small. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų.\nGnomish Cunning: advantage Intelligence, Wisdom ir Charisma gynimams.\nGnomish Lineage: Forest Gnome (Minor Illusion, Speak with Animals) arba Rock Gnome (Mending, Prestidigitation, mechaniniai žaislai).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1017, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Goliatas (Goliath)", CreatedAt = Utc(8, 10, 10, 40),
            Content = "Dydis: Medium. Greitis: 35 pėdos.\n\nGiant Ancestry: pasirenkama milžinų giminės dovana (pvz., Stone's Endurance ar Fire's Burn).\nPowerful Build: advantage išsilaisvinti iš Grappled, keliamoji galia skaičiuojama kaip didesnio dydžio būtybės.\nLarge Form (5 lygis): trumpam tampa Large dydžio.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1018, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Pusūgis (Halfling)", CreatedAt = Utc(8, 10, 10, 50),
            Content = "Dydis: Small. Greitis: 30 pėdų.\n\nBrave: advantage gynimams nuo Frightened.\nHalfling Nimbleness: gali judėti per didesnių būtybių užimamą vietą.\nLuck: išmetus 1 ant d20 testo, metimą galima permesti.\nNaturally Stealthy: gali slėptis už didesnės būtybės.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1019, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Žmogus (Human)", CreatedAt = Utc(8, 10, 11, 0),
            Content = "Dydis: Medium arba Small. Greitis: 30 pėdų.\n\nResourceful: po kiekvieno ilgojo poilsio gauna Heroic Inspiration.\nSkillful: meistriškumas vienam papildomam įgūdžiui.\nVersatile: papildomas Origin feat (pvz., Skilled, Alert).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1020, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Orkas (Orc)", CreatedAt = Utc(8, 10, 11, 10),
            Content = "Dydis: Medium. Greitis: 30 pėdų.\n\nDarkvision 120 pėdų.\nAdrenaline Rush: Dash kaip bonus action ir laikinų gyvybės taškų, lygių meistriškumo premijai.\nRelentless Endurance: kartą per ilgąjį poilsį, kritus iki 0 gyvybės taškų, lieka 1 gyvybės taškas.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1021, AuthorId = SystemUserId, CategoryId = RacesCategoryId, Title = "Velniakilmis (Tiefling)", CreatedAt = Utc(8, 10, 11, 20),
            Content = "Dydis: Medium arba Small. Greitis: 30 pėdų.\n\nDarkvision 60 pėdų.\nFiendish Legacy: Abyssal, Chthonic arba Infernal – nusako atsparumą ir įgimtus burtus.\nOtherworldly Presence: žino Thaumaturgy cantrip.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1022, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Fire Bolt (cantrip)", CreatedAt = Utc(8, 10, 11, 30),
            Content = "Mokykla: Evocation. Atstumas: 120 pėdų. Veiksmas: Action.\n\nNuotolinė burtų ataka, 1d10 fire žalos. Nedėvimi ir nelaikomi degūs daiktai užsidega.\nŽala didėja 5, 11 ir 17 lygiais (2d10, 3d10, 4d10).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1023, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Eldritch Blast (cantrip)", CreatedAt = Utc(8, 10, 11, 40),
            Content = "Mokykla: Evocation. Atstumas: 120 pėdų. Veiksmas: Action.\n\nSpindulys daro 1d10 force žalos. 5, 11 ir 17 lygiais atsiranda papildomi spinduliai, kuriuos galima nukreipti į skirtingus taikinius.\nDažnai derinamas su raganiaus Agonizing Blast invokacija.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1024, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Magic Missile (1 lygis)", CreatedAt = Utc(8, 10, 11, 50),
            Content = "Mokykla: Evocation. Atstumas: 120 pėdų.\n\nTrys strėlės, kiekviena automatiškai pataiko ir daro 1d4 + 1 force žalos.\nDidesnio lygio vieta prideda po vieną strėlę.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1025, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Shield (1 lygis)", CreatedAt = Utc(8, 10, 12, 0),
            Content = "Mokykla: Abjuration. Veiksmas: Reaction, kai į tave pataikoma arba esi Magic Missile taikinys.\n\nIki tavo kito ėjimo pradžios +5 AC (įskaitant prieš ataką, kuri sukėlė reakciją), o Magic Missile tavęs nežaloja.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1026, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Cure Wounds (1 lygis)", CreatedAt = Utc(8, 10, 12, 10),
            Content = "Mokykla: Abjuration. Atstumas: Touch.\n\nPaliesta būtybė atgauna 2d8 + burtų savybės modifikatorius gyvybės taškų.\nKiekvienas aukštesnis burtų vietos lygis prideda 2d8.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1027, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Healing Word (1 lygis)", CreatedAt = Utc(8, 10, 12, 20),
            Content = "Mokykla: Abjuration. Atstumas: 60 pėdų. Veiksmas: Bonus Action.\n\nMatoma būtybė atgauna 2d4 + burtų savybės modifikatorius gyvybės taškų.\nPatogus pakelti kritusį sąjungininką neprarandant veiksmo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1028, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Bless (1 lygis)", CreatedAt = Utc(8, 10, 12, 30),
            Content = "Mokykla: Enchantment. Trukmė: koncentracija, iki 1 minutės.\n\nIki trijų būtybių prie atakų ir gynimų metimų prideda 1d4.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1029, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Detect Magic (1 lygis, ritualas)", CreatedAt = Utc(8, 10, 12, 40),
            Content = "Mokykla: Divination. Trukmė: koncentracija, iki 10 minučių.\n\n30 pėdų spinduliu jauti magiją, matai aurą aplink magiškus objektus ir sužinai jų magijos mokyklą.\nKaip ritualas buriamas be burtų vietos (užtrunka 10 minučių ilgiau).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1030, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Misty Step (2 lygis)", CreatedAt = Utc(8, 10, 12, 50),
            Content = "Mokykla: Conjuration. Veiksmas: Bonus Action.\n\nTeleportuojiesi iki 30 pėdų į matomą neužimtą vietą. Komponentas – tik žodinis.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1031, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Hold Person (2 lygis)", CreatedAt = Utc(8, 10, 13, 0),
            Content = "Mokykla: Enchantment. Atstumas: 60 pėdų. Trukmė: koncentracija, iki 1 minutės.\n\nHumanoidas daro Wisdom gynimą; nepavykus jis yra Paralyzed. Kiekvieno savo ėjimo pabaigoje jis kartoja gynimą.\nAukštesnio lygio vieta leidžia pasirinkti papildomų taikinių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1032, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Counterspell (3 lygis)", CreatedAt = Utc(8, 10, 13, 10),
            Content = "Mokykla: Abjuration. Atstumas: 60 pėdų. Veiksmas: Reaction, kai matoma būtybė buria burtą.\n\nBurtininkas daro Constitution gynimą; nepavykus burtas nepavyksta, o jo burtų vieta neišnaudojama.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1033, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Haste (3 lygis)", CreatedAt = Utc(8, 10, 13, 20),
            Content = "Mokykla: Transmutation. Trukmė: koncentracija, iki 1 minutės.\n\nTaikinys gauna +2 AC, advantage Dexterity gynimams, dvigubą greitį ir papildomą ribotą veiksmą (viena ataka, Dash, Disengage, Hide arba Utilize).\nBurtui baigusis taikinys vieną ėjimą negali judėti ir veikti.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1034, AuthorId = SystemUserId, CategoryId = SpellsCategoryId, Title = "Revivify (3 lygis)", CreatedAt = Utc(8, 10, 13, 30),
            Content = "Mokykla: Necromancy. Atstumas: Touch. Komponentas: deimantas, vertas 300+ gp, sunaudojamas.\n\nBūtybė, mirusi ne anksčiau nei prieš minutę, atgyja su 1 gyvybės tašku. Neveikia mirus nuo senatvės ir neatkuria trūkstamų kūno dalių.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1035, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Advantage ir Disadvantage", CreatedAt = Utc(8, 10, 13, 40),
            Content = "Turint advantage metami du d20 ir imamas didesnis rezultatas, turint disadvantage – mažesnis.\nKeli advantage šaltiniai nesusideda. Jei yra ir advantage, ir disadvantage, jie panaikina vienas kitą ir metamas vienas d20.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1036, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Koncentracija", CreatedAt = Utc(8, 10, 13, 50),
            Content = "Kai kurie burtai išlieka tik tol, kol burtininkas koncentruojasi. Vienu metu galima koncentruotis tik į vieną burtą.\nGavus žalos daromas Constitution gynimas: DC 10 arba pusė gautos žalos (imamas didesnis, ne daugiau nei 30). Nepavykus koncentracija nutrūksta.\nKoncentracija taip pat nutrūksta tapus Incapacitated arba mirus.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1037, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Trumpasis ir ilgasis poilsis", CreatedAt = Utc(8, 10, 14, 0),
            Content = "Trumpasis poilsis (Short Rest): bent 1 valanda. Galima išleisti Hit Dice ir atgauti gyvybės taškų.\nIlgasis poilsis (Long Rest): bent 8 valandos, iš jų ne daugiau kaip 2 budint. Atgaunami visi gyvybės taškai ir visi išleisti Hit Dice, sumažėja Exhaustion lygis.\nJei poilsį nutraukia bent valandą trunkanti įtempta veikla (kova, žygis, burtai), jį reikia pradėti iš naujo.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1038, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Mirties gynimai (Death Saving Throws)", CreatedAt = Utc(8, 10, 14, 10),
            Content = "Kritus iki 0 gyvybės taškų, kiekvieno ėjimo pradžioje metamas d20 be modifikatorių.\n10 ir daugiau – sėkmė, mažiau – nesėkmė. Trys sėkmės – būtybė stabilizuojasi, trys nesėkmės – miršta.\nIšmetus 1 skaičiuojamos dvi nesėkmės, išmetus 20 – atgaunamas 1 gyvybės taškas.\nŽala esant 0 gyvybės taškų prideda nesėkmę (kritinis smūgis – dvi).\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1039, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Išsekimas (Exhaustion)", CreatedAt = Utc(8, 10, 14, 20),
            Content = "Išsekimas turi lygius nuo 1 iki 6.\nKiekvienas lygis mažina visus d20 testus 2 × lygis ir greitį 5 × lygis pėdų.\nPasiekus 6 lygį būtybė miršta. Ilgasis poilsis sumažina išsekimą vienu lygiu.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1040, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Priedanga (Cover)", CreatedAt = Utc(8, 10, 14, 30),
            Content = "Half Cover: +2 prie AC ir Dexterity gynimų (pvz., žemas mūras, kita būtybė).\nThree-Quarters Cover: +5 prie AC ir Dexterity gynimų.\nTotal Cover: taikinio negalima tiesiogiai pasiekti atakomis ar burtais.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." },
        new() { Id = 1041, AuthorId = SystemUserId, CategoryId = RulesCategoryId, Title = "Būsenos (Conditions)", CreatedAt = Utc(8, 10, 14, 40),
            Content = "Blinded, Charmed, Deafened, Exhaustion, Frightened, Grappled, Incapacitated, Invisible, Paralyzed, Petrified, Poisoned, Prone, Restrained, Stunned, Unconscious.\n\nDažniausios: Prone – atakos artimu atstumu prieš tave turi advantage, nuotolinės – disadvantage. Restrained – greitis 0, tavo atakos su disadvantage, prieš tave – su advantage. Paralyzed ir Unconscious – artimos atakos, kurios pataiko, yra kritinės.\n\nŠaltinis: System Reference Document 5.2.1 (Wizards of the Coast, CC-BY-4.0), santrauka lietuviškai." }
    ];
}
