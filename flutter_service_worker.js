'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "31a7815a5f93d19933a869e34342e7e2",
"version.json": "eb227d71fec66ff55cf9a72088eccd29",
"index.html": "4e9e2f42e05fa66713b5d00e5afc87fa",
"/": "4e9e2f42e05fa66713b5d00e5afc87fa",
"CNAME": "9e50f0c1c43a14277cee25e523b6881e",
"main.dart.js": "61eec0da461eedb7f71fb7874eccbe82",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"favicon.png": "b8657a3440fce92ca4e25cdb7fa7e7ff",
"icons/Icon-192.png": "82000cded7efa75517803a74f26023bb",
"icons/Icon-maskable-192.png": "6f40e02c3eae1f57d89404ecba713e4c",
"icons/Icon-maskable-512.png": "6fcf687ede0964fc1e9d582715800bc0",
"icons/Icon-512.png": "36a83f069af5b749d7ac09871a8c624a",
"manifest.json": "79a55d5a7ac87bb31e99894147b3f6b6",
"assets/NOTICES": "c920f5295ffb42c32876acd6cdc70924",
"assets/FontManifest.json": "ed33ec3c7c039cd2c9a7a3e2391d29db",
"assets/AssetManifest.bin.json": "da0e37a0ec68a15219bd5db71703296c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "b93248a553f9e8bc17f1065929d5934b",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"assets/AssetManifest.bin": "d1d79dfacc6eee630cbbf7673bb9d61f",
"assets/fonts/MaterialIcons-Regular.otf": "e7069dfd19b331be16bed984668fe080",
"assets/assets/images/parchment_9slice.png": "6625462687be07b6c3ba5468d63e45ff",
"assets/assets/images/card_back_thumb.png": "c8a74bdae954467ee59567ccf30b7a12",
"assets/assets/images/table_wood_tile.png": "bc49063538dee2d90eb1adb20d8fb1e4",
"assets/assets/images/card_back.png": "2d22868517a8e4bfb0db4d3b46f88194",
"assets/assets/cards/full/sucker_punch.jpg": "b810a807475fdbccb72d152ddb13165a",
"assets/assets/cards/full/guru_gooji.jpg": "d2d9535afec0acc84cadcced62741e05",
"assets/assets/cards/full/coach_hulk.jpg": "7c56964a517c9b339b7b5a7879ed0bce",
"assets/assets/cards/full/focus.jpg": "9d8f3985f46d8ffec3572e9b45cab138",
"assets/assets/cards/full/boxing_gloves.jpg": "851ec40d9772be59a917a3c0d20caada",
"assets/assets/cards/full/yellow_belt.jpg": "3569a6b4911d8880cdecbf1e6ef86c11",
"assets/assets/cards/full/sumo_turtle.jpg": "5d4f41d5215b06cde0d5ec481cd180e3",
"assets/assets/cards/full/rebirth.jpg": "4aba7a8f2488842d9a90333ab705b2dd",
"assets/assets/cards/full/steroids.jpg": "b8fe6310a9d60cf7fa6901925d6b1db9",
"assets/assets/cards/full/gamble.jpg": "f99e5fa3865844e93a25f7abbbfa9cc3",
"assets/assets/cards/full/crocodile_dandoo.jpg": "132b3cecd73d32ec8097b3b75e04fd41",
"assets/assets/cards/full/clouded_salamander.jpg": "92116a6dfad77740136e59dacb2bcbe0",
"assets/assets/cards/full/coral_snake.jpg": "889668bc3590f3fdd9ea1edfecd15207",
"assets/assets/cards/full/mr_minami.jpg": "01ff9d0cdf65913e55bd81e2503adcff",
"assets/assets/cards/full/flying_kick.jpg": "1d7485e1a5ef0aa1511709845d59290c",
"assets/assets/cards/full/headlock.jpg": "3306e4f20b98863d7d72b90449ae6d99",
"assets/assets/cards/full/sparring_boots.jpg": "97ac1b0a55e91c3d35cf4d126e64ade4",
"assets/assets/cards/full/black_toad.jpg": "025a1013c493a547870ad3d67956d3b7",
"assets/assets/cards/full/golden_gloves.jpg": "83c87db442ef4fd21ea10ff26a8584e2",
"assets/assets/cards/full/right_hook.jpg": "f43c7c48e9409b460545b25f41a3ffa5",
"assets/assets/cards/full/panther_chameleon.jpg": "1f96eee42e8d02ec9ceb9374ce8878bb",
"assets/assets/cards/full/master_shatter.jpg": "2b78cd88343ee0abe36f90de7902e038",
"assets/assets/cards/full/iron_wrench.jpg": "bf9f601cf45ec25d79f6e195ca7dca47",
"assets/assets/cards/full/king_of_the_crocs.jpg": "647645a9a332424473aa70e4299e8dcd",
"assets/assets/cards/full/timeout.jpg": "354f30230817922d0e06585ec9610153",
"assets/assets/cards/full/newt.jpg": "a3c617e51a9ba86dcea5601363ccbea3",
"assets/assets/cards/full/toada.jpg": "45d90586a8630210a85bd413a0de8be5",
"assets/assets/cards/full/shaolin_cane.jpg": "6eadcc2c042b384357ca46c267e2dde9",
"assets/assets/cards/full/smoog.jpg": "681b427146b670993e76be5d5c62d47d",
"assets/assets/cards/full/puff_adder.jpg": "6de71524dc44f7e23bf501c59db979ab",
"assets/assets/cards/full/wrist_wraps.jpg": "c028096eb18e45c6e85d248fa32db4a6",
"assets/assets/cards/full/painted_turtle.jpg": "d970cbdc22baa3cd6f7312b9a046607b",
"assets/assets/cards/full/goliath_frog.jpg": "21efa6a98307209ef9c1de7080090b20",
"assets/assets/cards/full/giant_salamander.jpg": "536cf3112e55a885f11d78e9537d2c0d",
"assets/assets/cards/full/bullfrog.jpg": "20f27906cd4cd1333393a3956b3b2e37",
"assets/assets/cards/full/desert_tortoise.jpg": "35f2dee61ebb774eddb823e839da41cb",
"assets/assets/cards/full/tipsy_turtle.jpg": "6b16812948bc0c44c1e2383cff74b8ef",
"assets/assets/cards/full/veiled_chameleon.jpg": "5b2cfd36bccdb124b69f5884719c355c",
"assets/assets/cards/full/fists_of_fury.jpg": "79584eddc92413c4e51d0128370526b8",
"assets/assets/cards/full/master_toshi.jpg": "98a06a30d15256e1cf2791f333a3c480",
"assets/assets/cards/full/spawning_suit.jpg": "69320b53d793542b9e0dfcedf02fd040",
"assets/assets/cards/full/brown_snake.jpg": "78ccfbdd81bc2ba087455c629364e610",
"assets/assets/cards/full/humongous_spawn.jpg": "97e760e0726bc57ab412692e48f7d709",
"assets/assets/cards/full/bogart_toad.jpg": "84ed906140dbe97bcdf9f9befa36f34d",
"assets/assets/cards/full/professor_ribbitdore.jpg": "c540d8feebcf4f3a5ee64105df1092d6",
"assets/assets/cards/full/combat_headgear.jpg": "be0edf3b23a7c0767324679bddf7edbf",
"assets/assets/cards/full/sir_scurry.jpg": "3a7ad13da739cc2e9e7fc275d1e11a26",
"assets/assets/cards/full/chameleon_skin.jpg": "9056b3d91ec699e0b10669f147d4092d",
"assets/assets/cards/full/white_belt.jpg": "81786e2667c125f83d1725a897d5d913",
"assets/assets/cards/full/switcheroo.jpg": "d62a372c6d70cb62e1c9aa16f1ca90d1",
"assets/assets/cards/full/python_emperor.jpg": "b2f0bb50b3116a775778f4e8d2bd936d",
"assets/assets/cards/full/anaconda.jpg": "4ac713eae4b28eacbc9810dd9dbadc01",
"assets/assets/cards/full/gila_monster.jpg": "3b213360a5fea846b93876d563278358",
"assets/assets/cards/full/brass_knuckles.jpg": "0b0642ab67a1675ffd342f7d2dd8f8d2",
"assets/assets/cards/full/nunchucks.jpg": "931b2dcef026ff6eb0a653d34ea2a018",
"assets/assets/cards/full/marbled_salamander.jpg": "218e219794ec3649d3067cdd8be4a5fc",
"assets/assets/cards/full/hypnotoad.jpg": "fc9d0a5dc698cc20db0a4abb668a72e1",
"assets/assets/cards/full/lonely_lizard.jpg": "cebd1d79e974965382f88c2774b31c76",
"assets/assets/cards/full/dwarf_crocodile.jpg": "21e12f9e6aa88488989171b54f4a9796",
"assets/assets/cards/full/oak_toad.jpg": "1f2c7032dca4d53d8ace9799aa35d488",
"assets/assets/cards/full/weapon_rack.jpg": "150f9063b30ecd507c6461d022ec954b",
"assets/assets/cards/full/silent_lee.jpg": "1f86c7bf94b76080c2c39deb34e1541f",
"assets/assets/cards/full/komodo_dragon.jpg": "0a1cbc555e431a3ea80a722a20eba4f3",
"assets/assets/cards/full/pygmy_chameleon.jpg": "0d6bdb13df24bba0300f7ee240ab2b28",
"assets/assets/cards/full/baseball_bat.jpg": "2d82a383985b5387b2592edd3973bfa0",
"assets/assets/cards/full/king_cobra.jpg": "0731589bd58c65bc6964b7d1154d32b9",
"assets/assets/cards/full/river_crocodile.jpg": "2b95e433e4e01bc63dd6652e21976e9c",
"assets/assets/cards/full/pei_mai.jpg": "c0eb6469e40acb69bddc90885d4c46bf",
"assets/assets/cards/full/rain_frog.jpg": "31d8e3b418621a0d5b27de7e8d2819fb",
"assets/assets/cards/full/black_mamba.jpg": "45217eb2a6446b770eaa104a65b9c2c6",
"assets/assets/cards/full/crane_kick.jpg": "ae0354993f0e59d9aaf58426f6b6c0ff",
"assets/assets/cards/full/open_palm_strike.jpg": "a04f9edf422efef251179f496fcc8e5c",
"assets/assets/cards/full/twin_katanas.jpg": "bf237a942f1b3b3f174050f39272f070",
"assets/assets/cards/full/axolotl.jpg": "be397e7ad6345dcdb3c5b19537d78634",
"assets/assets/cards/full/harlequin_toad.jpg": "ca55f5dc655359c474871e9695712c04",
"assets/assets/cards/full/concentrate.jpg": "fd85f1a07685ee7418d58418e34317a0",
"assets/assets/cards/full/tree_frog.jpg": "f38ea3d64753803f8a78a7544a6fcb96",
"assets/assets/cards/full/mentor_morphos.jpg": "9311fe03698bc3f02af896f6c83e2ac6",
"assets/assets/cards/full/uppercut.jpg": "8f2902ffba7335e9b5b16b6936f12e51",
"assets/assets/cards/full/cane_toad.jpg": "29a8b4ea3d1f0c42bd820b8ace47630e",
"assets/assets/cards/full/mugger_crocodile.jpg": "d777092e22e81b2bb8770739d68270c1",
"assets/assets/cards/full/dart_frog.jpg": "decda1414289675d2c41fe51a950570d",
"assets/assets/cards/full/nipple_twist.jpg": "fc1623b04cb02fc9b7fd7ad4f705eda0",
"assets/assets/cards/full/bo_staff.jpg": "36e2b7b83cc2cd8b38d4757f386aeb00",
"assets/assets/cards/full/spawning_sword.jpg": "97f6b1c72aaf324e033a40544c82890b",
"assets/assets/cards/full/spawning_bed.jpg": "e8a474cd7f0f1ca57d8075f9fa839823",
"assets/assets/cards/full/red_spotted_frog.jpg": "7f16a8b051f1a0355fac3e81a6da0960",
"assets/assets/cards/full/coach_nickey.jpg": "0963fb8bcd11e1c70ec7b3fe60c162b6",
"assets/assets/cards/full/great_crocodile.jpg": "ca492d372d9dc766a2c2709d8b57370a",
"assets/assets/cards/full/spawn.jpg": "e7bcee80d973b785323fffd2da4cb3c1",
"assets/assets/cards/full/kung_fu_gi.jpg": "1cf9343f783d7f8160d1e6cf85fe3c0b",
"assets/assets/cards/full/champions_belt.jpg": "9739f95be2ec654572fc4e8f946cc54e",
"assets/assets/cards/full/smoke_bomb.jpg": "4e7aa65a3f54f85d3b1d78fc70c058ef",
"assets/assets/cards/full/snapping_turtle.jpg": "a4a9e543bcedfaf0b6a5c25dc3d96f07",
"assets/assets/cards/full/twin_sai.jpg": "dd9a7b520493061ae44ef04353d5edaf",
"assets/assets/cards/full/basilisk.jpg": "b4dbcd36db0283063a336aa8d05ad92d",
"assets/assets/cards/full/introduce_a_champion.jpg": "ba6605ea1b1fd9b4c87c1d7797e49e26",
"assets/assets/cards/full/gecko.jpg": "cfddc954301b05efffb13ba5d03b57f5",
"assets/assets/cards/full/meteor_hammer.jpg": "a29e5819d61ef7778e9a4d3639572012",
"assets/assets/cards/full/rearm.jpg": "61e3e83043a11a69a5de90304cc4e68a",
"assets/assets/cards/full/tag_team.jpg": "facdea0966a2500063f32e5813bb6556",
"assets/assets/cards/full/fire_salamander.jpg": "6aa991202146991696397df6f13f37eb",
"assets/assets/cards/full/iguana.jpg": "4144f839ae6bd658898273b450a1b309",
"assets/assets/cards/full/mass_metamorphosis.jpg": "191acb8561388ea42d709a3ada64f1af",
"assets/assets/cards/full/bloated_toad.jpg": "a8a8963a5513a6a46cae36df8bbce236",
"assets/assets/cards/full/siren_salamander.jpg": "6e03a164b95392cbdc3ced74ddb42acf",
"assets/assets/cards/full/croackers_gi.jpg": "1ae56116aaeb79087a522f760c038fea",
"assets/assets/cards/full/shifuu_kuu.jpg": "6547603d2179d6931094c6dc2e13ede8",
"assets/assets/cards/full/meditate.jpg": "3ef9c503550f243854ef8f07bdee1886",
"assets/assets/cards/full/kick_and_punch.jpg": "598b1509458f4084a95d1bd316d78857",
"assets/assets/cards/full/metamorphosis.jpg": "1f2ea51d146d442a2942563ecaea65d8",
"assets/assets/cards/full/roundhouse_kick.jpg": "bc9bbc8c83574b9f5d7572578280cddf",
"assets/assets/cards/full/barbed_wire.jpg": "ddbd9f41806967c2c58e52952ec6b654",
"assets/assets/cards/full/alligator.jpg": "23021c865ee5e90597cd2c7dcb7b415a",
"assets/assets/cards/full/double_headed_viper.jpg": "c6db2001a461d816fd00c0e641bef803",
"assets/assets/cards/full/bokken.jpg": "ce015e762befb149329a92875f8281ff",
"assets/assets/cards/full/glass_frog.jpg": "35422fab68ac1225a5c1324dd180a07a",
"assets/assets/cards/full/marsh_crocodile.jpg": "a5ae68551451c11bbe0a47450b14b867",
"assets/assets/cards/full/caiman.jpg": "b056a376fd7f1d8794c65bcf44d4055f",
"assets/assets/cards/full/tail_swipe.jpg": "ea8455416aa4cee2654bb662bf2546f3",
"assets/assets/cards/full/black_belt.jpg": "a3def8871215033441a385517006b08d",
"assets/assets/cards/thumb/sucker_punch.jpg": "1bc2b769953513df94cb0e4b610a462e",
"assets/assets/cards/thumb/guru_gooji.jpg": "4ee25e95a4424e143dee59067644b7b9",
"assets/assets/cards/thumb/coach_hulk.jpg": "ffcd0eb532a14a21011afc3e87987b93",
"assets/assets/cards/thumb/focus.jpg": "ffee31181332e99f5dc5468c7793ed95",
"assets/assets/cards/thumb/boxing_gloves.jpg": "05134aa184b06017b5357d76d85084e4",
"assets/assets/cards/thumb/yellow_belt.jpg": "d0cd1def4f42102391e80719fe19f0d0",
"assets/assets/cards/thumb/sumo_turtle.jpg": "c8c57c2b09e60081efaca4a5c01c50e6",
"assets/assets/cards/thumb/rebirth.jpg": "4c9db6898c1a3fdfae78f0af0cb4233b",
"assets/assets/cards/thumb/steroids.jpg": "f1d5b1efef0e75a9ca58bd14717c1b76",
"assets/assets/cards/thumb/gamble.jpg": "b374d1ec9b97f17d2539cdf342450f2f",
"assets/assets/cards/thumb/crocodile_dandoo.jpg": "2c4d838a47d2a8350bb28f2888a0744e",
"assets/assets/cards/thumb/clouded_salamander.jpg": "cac9e2b40f4fb70dc4a4413b7616d78e",
"assets/assets/cards/thumb/coral_snake.jpg": "9042d6dacb1554ac96caceefbfada226",
"assets/assets/cards/thumb/mr_minami.jpg": "a5454d0683616f2428c922c27afd4906",
"assets/assets/cards/thumb/flying_kick.jpg": "293650a8fb87d7b70a842814b697c556",
"assets/assets/cards/thumb/headlock.jpg": "18a381bf6ec2c0ddb2cc8ceb7e5d6beb",
"assets/assets/cards/thumb/sparring_boots.jpg": "df883ff7ab865e2582d1c748c34d687f",
"assets/assets/cards/thumb/black_toad.jpg": "bfc63ea7f00c52cf64c5f793211ca37b",
"assets/assets/cards/thumb/golden_gloves.jpg": "8f432a1a46448e258c283ff3785940e9",
"assets/assets/cards/thumb/right_hook.jpg": "944cbe4737d558c20684c1fa80cc9a82",
"assets/assets/cards/thumb/panther_chameleon.jpg": "dd1da8ac2460eba0cce155644f6c54bf",
"assets/assets/cards/thumb/master_shatter.jpg": "a259b856839ad50f68d72d601fbe867c",
"assets/assets/cards/thumb/iron_wrench.jpg": "bf6fa95ae65cad52e9bb43af65bae0b9",
"assets/assets/cards/thumb/king_of_the_crocs.jpg": "72805902a61865dbdf779df409a0957f",
"assets/assets/cards/thumb/timeout.jpg": "b1ff77656df0b4ff53964583bd797ad3",
"assets/assets/cards/thumb/newt.jpg": "fc3a4c0d28eec30ef229c453b12c0c02",
"assets/assets/cards/thumb/toada.jpg": "552704efb68e16d37733e4515220aa73",
"assets/assets/cards/thumb/shaolin_cane.jpg": "23c3888b5d24df9cf1bea4529abd47ee",
"assets/assets/cards/thumb/smoog.jpg": "63c9120573042653a1513ceea73b207f",
"assets/assets/cards/thumb/puff_adder.jpg": "6fa980f03c96015bf59c4883f16a66db",
"assets/assets/cards/thumb/wrist_wraps.jpg": "770f3bf364e022aeb87bcb04a6a0e230",
"assets/assets/cards/thumb/painted_turtle.jpg": "1ea811e09605b00a4997076697188bf3",
"assets/assets/cards/thumb/goliath_frog.jpg": "39fb5df436a23528f44e09e32c120242",
"assets/assets/cards/thumb/giant_salamander.jpg": "2b52518b87c8eb1840394802c39cc228",
"assets/assets/cards/thumb/bullfrog.jpg": "4a5b973bcf0644467784c833e0d80fbf",
"assets/assets/cards/thumb/desert_tortoise.jpg": "2d289abf28917022abd001b4b1f42da7",
"assets/assets/cards/thumb/tipsy_turtle.jpg": "3b1508b23969e22c6e2e974f3682dab0",
"assets/assets/cards/thumb/veiled_chameleon.jpg": "624a280a4cef8c6024a632946a6c5163",
"assets/assets/cards/thumb/fists_of_fury.jpg": "73eadd95cdc382d2153a82e980e1dbd5",
"assets/assets/cards/thumb/master_toshi.jpg": "ded90b90bbd10a017df1d1c4604d36fb",
"assets/assets/cards/thumb/spawning_suit.jpg": "ba4bdce779189e3a86168ced15b2272f",
"assets/assets/cards/thumb/brown_snake.jpg": "d6b281a8d9b6a4f4e4a4070427f97679",
"assets/assets/cards/thumb/humongous_spawn.jpg": "7a4b59dff086f803883a1697e7a3b8a4",
"assets/assets/cards/thumb/bogart_toad.jpg": "3743e8865f9b8f2cbabda2fc4ac2818d",
"assets/assets/cards/thumb/professor_ribbitdore.jpg": "e0b3a2984f456864433325355e5296d2",
"assets/assets/cards/thumb/combat_headgear.jpg": "e0b2fed7b47ef42dae7402e427ecc384",
"assets/assets/cards/thumb/sir_scurry.jpg": "2ffd4c7e87117fe2a5f78146ed83ca60",
"assets/assets/cards/thumb/chameleon_skin.jpg": "6cb6bd171bba94fbb18dd4df1abcbc99",
"assets/assets/cards/thumb/white_belt.jpg": "5cb2707c012b7fcb6fb3d8ba73945f18",
"assets/assets/cards/thumb/switcheroo.jpg": "8967510a805e3e2d93d34eb4ced29b30",
"assets/assets/cards/thumb/python_emperor.jpg": "3f34a943a1314e85c11d43d7d03ebe66",
"assets/assets/cards/thumb/anaconda.jpg": "fcdc166aacc83ed8e6a74fc150390a82",
"assets/assets/cards/thumb/gila_monster.jpg": "0ad2b151416dab5c4070102b10801233",
"assets/assets/cards/thumb/brass_knuckles.jpg": "e489b21cd3a2864077f0c81d9c56b9cd",
"assets/assets/cards/thumb/nunchucks.jpg": "6cae447017effb8bd1c7b50326b359c8",
"assets/assets/cards/thumb/marbled_salamander.jpg": "2f28867320f43f6c4591c600ae595e3b",
"assets/assets/cards/thumb/hypnotoad.jpg": "1c0e59540618455643cb955f86b5b477",
"assets/assets/cards/thumb/lonely_lizard.jpg": "c21e027928b9b2f6c7039f0fee1b3f86",
"assets/assets/cards/thumb/dwarf_crocodile.jpg": "4c9126bd5a2b76e4d499834d4893f8cd",
"assets/assets/cards/thumb/oak_toad.jpg": "506235cdba314ebe1604ff5c1f0a2610",
"assets/assets/cards/thumb/weapon_rack.jpg": "23f9b91911da6ceb504e7a9a0f7ff9fb",
"assets/assets/cards/thumb/silent_lee.jpg": "b784640dd5054071a61a0b397a9338ad",
"assets/assets/cards/thumb/komodo_dragon.jpg": "cb7eade9a96d269dcf6aabb2327bb512",
"assets/assets/cards/thumb/pygmy_chameleon.jpg": "cf66e16bdd768ad3012e5fd046c1244d",
"assets/assets/cards/thumb/baseball_bat.jpg": "30e1f1afe5c2ec08aa7ffae68ff0d223",
"assets/assets/cards/thumb/king_cobra.jpg": "dc7062429e8cbe5b7b9e55c2d1b14652",
"assets/assets/cards/thumb/river_crocodile.jpg": "047ad988574afb548c8a2f8611873f48",
"assets/assets/cards/thumb/pei_mai.jpg": "cc4bb21aa567167a718568ab99a49fdb",
"assets/assets/cards/thumb/rain_frog.jpg": "1968fc0bfc7b4cff538326f17fb82574",
"assets/assets/cards/thumb/black_mamba.jpg": "81bf957bf67d986300d98bd759d5e8ea",
"assets/assets/cards/thumb/crane_kick.jpg": "4c3e740d6ee49993a8532d53da2e82f8",
"assets/assets/cards/thumb/open_palm_strike.jpg": "b25febc102936107da9b351cc3e42d71",
"assets/assets/cards/thumb/twin_katanas.jpg": "0b1b975dbdb742f0599ad69f1e63c3d8",
"assets/assets/cards/thumb/axolotl.jpg": "aa768d95f12815e14e8eca89cf014c49",
"assets/assets/cards/thumb/harlequin_toad.jpg": "42299d5a2f39926a5b4006a0e9c8a7d8",
"assets/assets/cards/thumb/concentrate.jpg": "f886a0a1a0b9491b57d0217fb4ecb48a",
"assets/assets/cards/thumb/tree_frog.jpg": "cdf567357ddf0062358a3e1d29c75ae8",
"assets/assets/cards/thumb/mentor_morphos.jpg": "dfc764e75eed42f683e9611d51d3c489",
"assets/assets/cards/thumb/uppercut.jpg": "9e3cf86a2093fa2013cc204ea51d7ee9",
"assets/assets/cards/thumb/cane_toad.jpg": "e5badb0249d43006847899d39bb83aff",
"assets/assets/cards/thumb/mugger_crocodile.jpg": "31e73ee37343eea0bb88bc3d7367b438",
"assets/assets/cards/thumb/dart_frog.jpg": "3dab2b1498c9d6dfd2a27f4b0797b651",
"assets/assets/cards/thumb/nipple_twist.jpg": "914fe2093aca38c9aab0e7aeac24b659",
"assets/assets/cards/thumb/bo_staff.jpg": "6e3380efc01d1868179c42cafe0e9017",
"assets/assets/cards/thumb/spawning_sword.jpg": "3bc0b24c912e6bbb58d13648dbc29c5b",
"assets/assets/cards/thumb/spawning_bed.jpg": "2476c6bb073e8e221a193b91ca035871",
"assets/assets/cards/thumb/red_spotted_frog.jpg": "62458e12bfb89ba1015682f81012323b",
"assets/assets/cards/thumb/coach_nickey.jpg": "27fc18a8bdb5f7da9325b84cdc347959",
"assets/assets/cards/thumb/great_crocodile.jpg": "7f5912f5e90e6d883c2f3855e34a5309",
"assets/assets/cards/thumb/spawn.jpg": "aa81dd565ff56e471749314dbe69969e",
"assets/assets/cards/thumb/kung_fu_gi.jpg": "73195bea7dfb6fb61ba1fa13448cf3ef",
"assets/assets/cards/thumb/champions_belt.jpg": "d6dc119bda7bf07779baa73d5afca18a",
"assets/assets/cards/thumb/smoke_bomb.jpg": "4da1aa725d4730b99a3cea46b0a5e207",
"assets/assets/cards/thumb/snapping_turtle.jpg": "8780d381ab5484130d2f0fcf4af940fb",
"assets/assets/cards/thumb/twin_sai.jpg": "a958b3fcee83c85b0d64afe0479d5182",
"assets/assets/cards/thumb/basilisk.jpg": "f7d3a310825d7811466d3ac3dec95f4a",
"assets/assets/cards/thumb/introduce_a_champion.jpg": "8decbd97f505814b30e48dc573d5f54d",
"assets/assets/cards/thumb/gecko.jpg": "103253033c8873dcffa3cc022c48e9cc",
"assets/assets/cards/thumb/meteor_hammer.jpg": "59777e6824f23316fecfb8ed841319e2",
"assets/assets/cards/thumb/rearm.jpg": "566d4b5c9cee0f061cb3532a9b97e796",
"assets/assets/cards/thumb/tag_team.jpg": "00082c7259ff83da60e5df70fada4820",
"assets/assets/cards/thumb/fire_salamander.jpg": "6230636754b04c77d011ccbc9aa0d40c",
"assets/assets/cards/thumb/iguana.jpg": "0a501e7dd3344eda544a671f13ace574",
"assets/assets/cards/thumb/mass_metamorphosis.jpg": "4d8d8a7f571309f94e5f65c990467712",
"assets/assets/cards/thumb/bloated_toad.jpg": "cfaaf7159a93dce6e209abf0a7962c7f",
"assets/assets/cards/thumb/siren_salamander.jpg": "ebb0a32f16ff48ac39511cbb9ddae95a",
"assets/assets/cards/thumb/croackers_gi.jpg": "df6a6aef0471c7ad252db7127050de80",
"assets/assets/cards/thumb/shifuu_kuu.jpg": "5d144e758c4878c60392206cc5ca3780",
"assets/assets/cards/thumb/meditate.jpg": "cc98bf5839c8bb4153ce2fa4ff01cbae",
"assets/assets/cards/thumb/kick_and_punch.jpg": "ff3811c74cc0e75ec64e8e45fe6e9bee",
"assets/assets/cards/thumb/metamorphosis.jpg": "2e15437948124e38380e543a98171a03",
"assets/assets/cards/thumb/roundhouse_kick.jpg": "ffd5c3c6a033f530c0647ee185136014",
"assets/assets/cards/thumb/barbed_wire.jpg": "75dd16d7b74be47b2b90e6fb38064a06",
"assets/assets/cards/thumb/alligator.jpg": "db338e198a7092ecaf63d83f69c47e20",
"assets/assets/cards/thumb/double_headed_viper.jpg": "63e410e0a354f13ef7d9592491981be7",
"assets/assets/cards/thumb/bokken.jpg": "a27841ab944fbf6cef2930c421f68ed5",
"assets/assets/cards/thumb/glass_frog.jpg": "f85b6978cee1196093f12fe45442e7d2",
"assets/assets/cards/thumb/marsh_crocodile.jpg": "98cc9d0b04d10715c90a11e06b973eb1",
"assets/assets/cards/thumb/caiman.jpg": "4875a621437b759b93bb3b851704c5ed",
"assets/assets/cards/thumb/tail_swipe.jpg": "d3076ed2ff881281da5b7313f28c85e0",
"assets/assets/cards/thumb/black_belt.jpg": "59ec578f39997576f97c24562d3707a9",
"assets/assets/brand/logo_short.png": "7cf6d16b5e6711eac263bd6321a1e0f4",
"assets/assets/brand/dojo_pattern.png": "83ecb02b789d965300416347fce366b8",
"assets/assets/brand/logo.png": "40d4dec06eaf9496299e6eeb89e05c7e",
"assets/assets/brand/roca_logo.png": "9848916c3cc63d019a97bab8e6b8405e",
"assets/assets/icons/type_fighter.png": "0f1bc02d7f1a889c30c22f5430e3a4dd",
"assets/assets/icons/2.0x/type_fighter.png": "3df7aea572dabb38900098f16f4573a1",
"assets/assets/icons/2.0x/type_equipment.png": "43bd9a87fca9e788dc2ab85b3b075314",
"assets/assets/icons/2.0x/shuriken.png": "cddec1643a13cd879b07e3c3ccbc27e1",
"assets/assets/icons/2.0x/type_action.png": "ceffb88e120f9609ee17ec9443887a08",
"assets/assets/icons/3.0x/type_fighter.png": "bdf832fd927f0ade03bf1aa32b950108",
"assets/assets/icons/3.0x/type_equipment.png": "c9d7452d64f6cc7d5bb30aba660df841",
"assets/assets/icons/3.0x/shuriken.png": "de0b22abb72c4e55d7579cc24d8fd59b",
"assets/assets/icons/3.0x/type_action.png": "99a1d74a01a11a7348ee3cb87e73381a",
"assets/assets/icons/type_equipment.png": "bbfb544e19fa7d95ef88ec94a289437f",
"assets/assets/icons/shuriken.png": "375102122b27d8732d3e5e32de97f078",
"assets/assets/icons/type_action.png": "74c7e1e40ede49dee5ed68178612774e",
"assets/assets/fonts/Cormorant-Medium.ttf": "95e417376e3b5233c68c4903525b838c",
"assets/assets/fonts/OpenSans-SemiBold.ttf": "90165a8a4c0e78b49c567f7777b94ace",
"assets/assets/fonts/OpenSans-ExtraBold.ttf": "af4b58b61cb9d0bdfe8975e2de0a7dfb",
"assets/assets/fonts/Cormorant-SemiBold.ttf": "a7e74368b9f1348913aa135145b3a372",
"assets/assets/fonts/Cormorant-Bold.ttf": "a10699f554773c2078e7d3151ac93b60",
"assets/assets/fonts/OpenSans-Bold.ttf": "027da5c97e73f5437df672fdd60f4892",
"assets/assets/fonts/OpenSans-Regular.ttf": "2fbcd25b9acd7ff28653342e5425c5e8",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
