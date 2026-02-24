'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"404.html": "c250b486f0e28805b83c5c044e751ca3",
"assets/AssetManifest.bin": "cc5e01db70065c0bcad276cccb6dad4a",
"assets/AssetManifest.bin.json": "af2c872efb990e1d50b25a49ad865070",
"assets/AssetManifest.json": "ccaaac980aa416222b7528fcbde99efb",
"assets/assets/files/casa_assignment.pdf": "16adf582ad0a7b1b00d43d1c445b3783",
"assets/assets/images/app_icon.svg": "b9cb5f7a03cb7cb09e9f0efab5462cdd",
"assets/assets/images/app_icon_png.png": "f9d041e85bbb98fec09cf94bd6db0257",
"assets/assets/images/blog/add_image_blog.svg": "c5d306d7731abf2eb15719322aef6c03",
"assets/assets/images/blog/default_blog.png": "c23275d272ae0fcd17fba24da4029793",
"assets/assets/images/blog/ic_camera.svg": "b8490254f0543ddbfb4840671fe14ff6",
"assets/assets/images/blog/ic_comment.svg": "1615ebaa09184ac333b06a0c7657bade",
"assets/assets/images/blog/ic_comment_outlined.svg": "723d546416968fa87262d0ca145d7ca0",
"assets/assets/images/blog/ic_create_blog.svg": "45dc2e2f61b510c476ac37f4ec8b1290",
"assets/assets/images/blog/ic_dislikes.svg": "f4925eb99e86fe1f2e187408e6c67bad",
"assets/assets/images/blog/ic_dislike_outlined.svg": "b87383cd694833e34bf90cbaa310d913",
"assets/assets/images/blog/ic_divide.svg": "9f9a8befbcb38dcdc2bfc0a7ba3c520c",
"assets/assets/images/blog/ic_embed_link.svg": "84139e77a1f258a2f2e727e50fcde371",
"assets/assets/images/blog/ic_likes.svg": "556655a233ed57b494667210b475800c",
"assets/assets/images/blog/ic_like_outlined.svg": "fe4e379ee6ede49eef6c5f00aa4f1b05",
"assets/assets/images/blog/ic_list_orderd.svg": "c6f43764530c8970a3b0bda23f35662b",
"assets/assets/images/blog/ic_list_unorderd.svg": "7733dca4ba316cde3fc1fd104341fac3",
"assets/assets/images/blog/ic_list_unselected.svg": "ae38a296744e9e3b30d7930b20f39ba9",
"assets/assets/images/blog/ic_paste_link.svg": "cab895ec0c460bdcb381566f92134cea",
"assets/assets/images/blog/ic_text_size_14.svg": "1076394bba5f3598fb5d04c3646463b7",
"assets/assets/images/blog/ic_text_size_20.svg": "5255b63bc52d350dcc3a52801799381e",
"assets/assets/images/blog/ic_text_size_24.svg": "38e69e88f59c6107eaf426a9dbfe7d6b",
"assets/assets/images/blog/ic_views.svg": "33e697b5f10b6bf7f018bd7640e79712",
"assets/assets/images/c1.png": "b681646381601b1e22e7bda5dd84df7c",
"assets/assets/images/c2.png": "deb2b21fd9a2da0a9f674aba5fe8c986",
"assets/assets/images/c3.png": "bcf7a87710bccd04a94f26c6b33f6be4",
"assets/assets/images/c4.png": "b6a6448ed473f5cf7751d3e19c6e9fab",
"assets/assets/images/c5.png": "77b24ce50cf8f0cd63a99cc6066f85fa",
"assets/assets/images/c6.png": "73a6b3cd26687dc436223a8138ed3017",
"assets/assets/images/c7.png": "4ac66f43ebcf41bef0cd4fcbb97781fc",
"assets/assets/images/c8.png": "4590c6fd9908b7bd0f6dcaa64e488fa5",
"assets/assets/images/c9.png": "4779d6c930cc7b4509a870461cea52d5",
"assets/assets/images/default_profile.png": "bcd4d79ef2909f9b7d8332b3a79364ea",
"assets/assets/images/emp1.jpg": "8310ab709f70727b92fa1a6917897c82",
"assets/assets/images/emp2.jpg": "cbd4404bf1420de9a8cf7a0a4151dda2",
"assets/assets/images/employee/dashboard/ic_achievement_cup.svg": "0478e17a536eebed5f24de5dd2c805c6",
"assets/assets/images/employee/dashboard/ic_assignments_completed.svg": "ba5f2cba27f22ad2816445e4cd025f18",
"assets/assets/images/employee/dashboard/ic_badges_earned.svg": "76b62f44867cd612276a423d57cf05f3",
"assets/assets/images/employee/dashboard/ic_blogs.svg": "8fb50abc847d2a5c568a52d64214c8b0",
"assets/assets/images/employee/dashboard/ic_chat.svg": "e66d396b492a8fa7a7113e4e4760e9fa",
"assets/assets/images/employee/dashboard/ic_completed.svg": "d4ed1db97b9d574a95b65c2237b14eeb",
"assets/assets/images/employee/dashboard/ic_course_completed.svg": "688f303312087a304349ce7ceb6f8f65",
"assets/assets/images/employee/dashboard/ic_current_streak.svg": "65cb05868c77c4ed9163074040b60501",
"assets/assets/images/employee/dashboard/ic_enrolled_subject.svg": "36cc02bfd608b76abaddef648890650d",
"assets/assets/images/employee/dashboard/ic_failure.svg": "c74d82fd74b63c65003ff8599b9b0531",
"assets/assets/images/employee/dashboard/ic_favorites.svg": "87ea64064ece575892852cc35b85b9b1",
"assets/assets/images/employee/dashboard/ic_favorities.svg": "5d04a1631787a9a39415b610440e0a5c",
"assets/assets/images/employee/dashboard/ic_filter.svg": "e30607a8660c4b5ce6c85237d6392d7a",
"assets/assets/images/employee/dashboard/ic_forum.svg": "d64c5931a76cb45bd1aabee8fb92c44a",
"assets/assets/images/employee/dashboard/ic_home.svg": "408516faf23ac381a1dea842f6e9f233",
"assets/assets/images/employee/dashboard/ic_leader_board.svg": "63febef3aa9e62958bc473f1e13a582f",
"assets/assets/images/employee/dashboard/ic_lock.svg": "7c095b686b4109c0c204988d84a1c96f",
"assets/assets/images/employee/dashboard/ic_mobile_chat.svg": "a42238e24da0f9d40bf7191b436ee83a",
"assets/assets/images/employee/dashboard/ic_modules_completed.svg": "3dfbb5cac49bd1ad6ad48dfd3201af26",
"assets/assets/images/employee/dashboard/ic_more.svg": "6ba5618b64d84f33832a1807e395be53",
"assets/assets/images/employee/dashboard/ic_my_learning.svg": "3acde411f9bc65bc032cd7aa905144b8",
"assets/assets/images/employee/dashboard/ic_my_subjects.svg": "46c67198b31107d8abac3b1bb4ea0e02",
"assets/assets/images/employee/dashboard/ic_non_favorites.svg": "55da3f18b654d60df63efe81969abea5",
"assets/assets/images/employee/dashboard/ic_notification.svg": "fa5dacd4abfc1770d15137f3bd8ac1d9",
"assets/assets/images/employee/dashboard/ic_play_video.svg": "818ad3d46a7efd48f3931ee3301e64e4",
"assets/assets/images/employee/dashboard/ic_progress.svg": "2aa5e4f4fe0375376baca7b0ad855e73",
"assets/assets/images/employee/dashboard/ic_quiz_completed.svg": "d16fa3ecc8cfe74999e45a150ad6522c",
"assets/assets/images/employee/dashboard/ic_reset_password.svg": "bb73bf1a68322bafe7e0fca53d6bc6c2",
"assets/assets/images/employee/dashboard/ic_self_enrol.svg": "b95cfd3e54a4ed5ddc4aab78cff4f2e2",
"assets/assets/images/employee/dashboard/ic_self_enroll.svg": "401c52a5db67555210d9e3234a36ad6e",
"assets/assets/images/employee/dashboard/ic_star.svg": "8570f1666fceaea2a1339f2ef021206a",
"assets/assets/images/employee/dashboard/ic_support.svg": "95126fdfbb39f6aad61d26e4843d7f53",
"assets/assets/images/employee/dashboard/ic_time_invested.svg": "2d180403940065edb91aa2ab280930f6",
"assets/assets/images/employee/leader_board/ic_arrow_right.svg": "054c42eb342b445be7399160c678776e",
"assets/assets/images/employee/leader_board/ic_badge.png": "c53e65761a86b361191578c581fbf57e",
"assets/assets/images/employee/leader_board/ic_left.svg": "b6e2dc633997ad5d826f8737ab267e5c",
"assets/assets/images/employee/leader_board/ic_right.svg": "c4757c9e9a71b146aa93973a76aa5336",
"assets/assets/images/employee/module/ic_assignments.svg": "45f829c272445f687f8886a5d205197e",
"assets/assets/images/employee/module/ic_learning_platform.svg": "5c1ff1d9b6c64dd5e795472ebe5ce21c",
"assets/assets/images/employee/module/ic_module_card_holder.png": "88addb73d5f6b1c13394b90e4f2b473b",
"assets/assets/images/employee/module/ic_quiz.svg": "a42105af1e3921ba179a14e9f47b6715",
"assets/assets/images/employee/module/ic_read_material.svg": "01615bcfdc1ce0d88f7119b991795375",
"assets/assets/images/employee/module/ic_retry.svg": "9cca1f210c5d7d0d659ded9b543822ca",
"assets/assets/images/employee/module/ic_review.svg": "87182d6053ece8ed20d7343c49dc95f1",
"assets/assets/images/employee/module/ic_video_length.svg": "705be8630fc37d1646b1bd9b1920f59a",
"assets/assets/images/forum/ic_add.svg": "f3c03ea78c239bdd130a606963e90656",
"assets/assets/images/forum/ic_comments.svg": "1615ebaa09184ac333b06a0c7657bade",
"assets/assets/images/forum/ic_ongoing.svg": "9153459bed65fa92a540e4f939266d3d",
"assets/assets/images/forum/ic_reply.svg": "cb7c778a1ed77291f91d494c89d8006c",
"assets/assets/images/general/appriciate.svg": "2b414ba6b739f4bc31b766ff5adc70a6",
"assets/assets/images/general/arc_bg.svg": "e12d52dc4eb60d248bfc1bf8f6d8fc97",
"assets/assets/images/general/certificate_bg.svg": "e45ee4ac2d5b161f811e33818b18eeb0",
"assets/assets/images/general/certificate_logo.svg": "4257a181b5be34a28786767be30678b9",
"assets/assets/images/general/certificate_top_bg.svg": "452302d35db880049e1842eef9eee197",
"assets/assets/images/general/empty_screen_img.svg": "a6b0576eff44007a84124f2cf6a6e9d7",
"assets/assets/images/general/ic_android_download_qr.png": "9c17432701ec7f0a8a6a4d026a579f80",
"assets/assets/images/general/ic_app_store.png": "e1ee20558b124587773150d8b91bbd1f",
"assets/assets/images/general/ic_arrow_down.svg": "98c156b5271b0b6f7bda963357d9ebed",
"assets/assets/images/general/ic_back_button.svg": "6eb5d5f61cd3b2d63938bdb5d7d0df71",
"assets/assets/images/general/ic_blog.svg": "b7c85408537af4018191a0ecac11a349",
"assets/assets/images/general/ic_certificate.png": "d37f79db613823d0f84e47d2eb865e65",
"assets/assets/images/general/ic_change_password.svg": "ae13d342b433034f3df1d4c79d8a4d1f",
"assets/assets/images/general/ic_chat.svg": "b57ffe85bd3ba2adb175bfa10bc43f3e",
"assets/assets/images/general/ic_close.svg": "80e6c1bf182fb899ded445956d0a3645",
"assets/assets/images/general/ic_customer_service.svg": "7cf8600cfa3303d03eb2a2c1cbb789df",
"assets/assets/images/general/ic_default_profile.svg": "38bc9be7110470a0b7a30fc2a2e0740e",
"assets/assets/images/general/ic_double_tick.svg": "cfe34f0f0fd6c78fb71067dbda576f4d",
"assets/assets/images/general/ic_edit.svg": "45dc2e2f61b510c476ac37f4ec8b1290",
"assets/assets/images/general/ic_email.svg": "f4aa6d560b9974823a486e4f404fbdfb",
"assets/assets/images/general/ic_emoji_smiley.svg": "87bf7f7d952d71eab30e1d7b423a8c48",
"assets/assets/images/general/ic_forum.svg": "b3c37d1f01613463e62d7132edf9e63a",
"assets/assets/images/general/ic_home.svg": "ca1f108c21cc500ceacc4bc6b068d8ea",
"assets/assets/images/general/ic_ios_download_qr.png": "98cdda38514006275b63af3981c1ada6",
"assets/assets/images/general/ic_ms_teams.png": "33493103e0863dd35288fbe4de51e8d5",
"assets/assets/images/general/ic_notification.svg": "eba425e10bd7722d79fef4dc532aed29",
"assets/assets/images/general/ic_play_store.png": "54a42c31c37db107eb2d5900d7916a77",
"assets/assets/images/general/ic_profile.svg": "bcac5be1bd865b31500dc504be86525d",
"assets/assets/images/general/ic_search.svg": "534dfb6fb33f77f71cc3925ad7d41b1a",
"assets/assets/images/general/ic_star_highlighted.svg": "d6e1481d727651456fb3f23a63dec0a2",
"assets/assets/images/general/ic_star_un_highlighted.svg": "4e7c99676345f0068fb9ebcb947b6122",
"assets/assets/images/general/ic_timer.svg": "9fe5ee498ba4fb8144aacf1906b48499",
"assets/assets/images/general/jmr_certificate.svg": "fba3dbd1c8c28310f4a5861bce6d6ab8",
"assets/assets/images/general/network_issue_img.svg": "45b331776307bd803641d8f7e518ada0",
"assets/assets/images/gif/loader.gif": "ac33b854776914e124aac6a649d7713b",
"assets/assets/images/ic_app_icon.svg": "3d26c43a7a4175d473d3ee7ac37eb2ea",
"assets/assets/images/ic_course_notes.svg": "5566fcb48e5370e504666dccdc1d0e0c",
"assets/assets/images/ic_course_ques_set.svg": "0c1f1abbdf01a2d01dc47923d044ee8c",
"assets/assets/images/ic_course_text_doc.svg": "1314c48b5817fe3281b41bcf2cae71d1",
"assets/assets/images/ic_course_video.svg": "1e127f4d1978b4a25dfe177900017bec",
"assets/assets/images/ic_forward.svg": "dc7b79b49197a1482ee72803509285fd",
"assets/assets/images/ic_forward_png.png": "3270646dfb3d1652eb50a21b32dd9b90",
"assets/assets/images/ic_home.svg": "19eb3f9c6be5207424ac8addbeaccc47",
"assets/assets/images/ic_my_session.svg": "ad92bd782e2e52d7f003e0af5433f809",
"assets/assets/images/ic_oracle.svg": "6a71c60b7683cc317c06f9871f41d1fe",
"assets/assets/images/ic_profile.svg": "ece1b702d479c7c23dda4bc59a0f7512",
"assets/assets/images/ic_search.svg": "6174cd2ee66b7863080406cac783de63",
"assets/assets/images/ic_self_enroll.svg": "5b50c54675beb9d46a7190aa0ad3ee98",
"assets/assets/images/ic_video_icon.svg": "c3dc053f0a7f4b27cf121f8163fed421",
"assets/assets/images/login/ic_admin.svg": "80a7bec92cc31544027710f7a8331b3d",
"assets/assets/images/login/ic_eye_closed.svg": "3d247b26556a2371b13dbc3249275f2c",
"assets/assets/images/login/ic_eye_open.svg": "66b784f9833101ed151fff698b31c034",
"assets/assets/images/login/ic_learner.png": "f90daf2f24d320021eef3fdf4b672113",
"assets/assets/images/login/ic_management.svg": "5afa03ed31821918e9a70132cdbc57a5",
"assets/assets/images/management/dashboard/ic_avg_training_hours.svg": "2e82c420a1aadfcdf3ce21eecfe124d2",
"assets/assets/images/management/dashboard/ic_decreasing.svg": "fec08305c96bef88e1fb2cfcf21aa77e",
"assets/assets/images/management/dashboard/ic_employee_coverage.svg": "2943760e30afc2c202ae4af276c7af40",
"assets/assets/images/management/dashboard/ic_increasing.svg": "1ef679f285aebdc7c3bec54aaf626beb",
"assets/assets/images/management/dashboard/ic_info_tool_tip.svg": "6fe1966ba482432fed13799eac902c6a",
"assets/assets/images/management/dashboard/ic_info_tool_tip.svg.svg": "4cc1f3ffb2386cb68285c4d2b78e301e",
"assets/assets/images/management/dashboard/ic_performance_rating.svg": "3d286221299ff3893c7095c342e114a4",
"assets/assets/images/management/dashboard/ic_training_completion.svg": "d5133abd66dc4bbdd5b6194784fa5378",
"assets/assets/images/management/general/ic_export_button.svg": "ad74be38240dd39f4e68e4c776fa33c9",
"assets/assets/images/management/training/ic_marketing.svg": "d0839a0c47319aa0ac8de6da2ccf0a83",
"assets/assets/images/module1.png": "9bb3c34fc652b58b48df35456170d2b1",
"assets/assets/images/module2.png": "1e6ffa6015732d1b5ece0dbc18163165",
"assets/assets/images/module3.png": "663817fb3707372c4051457a093f64bf",
"assets/assets/images/module4.png": "1ff985c8544e56ac186c63ab718b16ac",
"assets/assets/images/oracle.svg": "b3773b48f8f6fa72284c03330a125ba1",
"assets/assets/images/webapp/login_img.png": "ce86a491252f09a1fa5a4b43bb11615d",
"assets/assets/images/webapp/login_img.svg": "bd2685c9c586de3d861d9021e97bd68c",
"assets/assets/locales/en_UK.json": "087ea69582cd2802206da2245b2b631f",
"assets/assets/locales/en_US.json": "c977bab604598e95644ad8146c541128",
"assets/assets/locales/hi_IN.json": "acd701e55774fce44906b45e5c80d184",
"assets/FontManifest.json": "a043adaf7612afbfee23a5523a490e0b",
"assets/fonts/Inter-Black.otf": "8eef1d181c64f2adb85ad1c93d62a550",
"assets/fonts/Inter-Bold.otf": "d6312ef1e6c284ca5266b4be8f74056e",
"assets/fonts/Inter-ExtraBold.otf": "61c3a939e328298696930667081b526b",
"assets/fonts/Inter-Light-BETA.otf": "4b9c74698ae36b374a12bc39304bf290",
"assets/fonts/Inter-Medium.otf": "3bd1056d001e1f22d4842ccfd88e3a5f",
"assets/fonts/Inter-Regular.otf": "6b39225d5fa67b3d717db7c92e88c6ad",
"assets/fonts/Inter-SemiBold.otf": "4276ed3693a662df6ab8091cccfa90d3",
"assets/fonts/MaterialIcons-Regular.otf": "4c53cae821c84330bb50a7033afde6d0",
"assets/NOTICES": "dbc4c64d30dbcdc51cfcedbe00419fec",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "d7d83bd9ee909f8a9b348f56ca7b68c6",
"assets/packages/quill_html_editor_v3/assets/camera_roll_icon.png": "962f1d57cab7451d4b92b236b1993bd5",
"assets/packages/quill_html_editor_v3/assets/delete_column.png": "62358bf5aa9ac7f18e2411e4a0c63f14",
"assets/packages/quill_html_editor_v3/assets/delete_row.png": "3a56332918794e49ffca20016948553d",
"assets/packages/quill_html_editor_v3/assets/delete_table.png": "37e148071ce0a306a27f296369e52f40",
"assets/packages/quill_html_editor_v3/assets/edit_table.png": "6a51397f56e90d98ae0b46a2e359676f",
"assets/packages/quill_html_editor_v3/assets/h1_dark.png": "aa135c261ba758a3990d4594d982104d",
"assets/packages/quill_html_editor_v3/assets/h2_dark.png": "037de75dfed94244b78e7493c6425586",
"assets/packages/quill_html_editor_v3/assets/insert_column_left.png": "114e6cca4b2f60a5eaebe4e574f2c36d",
"assets/packages/quill_html_editor_v3/assets/insert_column_right.png": "fb27c4e3cc557089f79dd1f0cc937d62",
"assets/packages/quill_html_editor_v3/assets/insert_row_above.png": "80ae3856d5f7415d9957d9a1699ec782",
"assets/packages/quill_html_editor_v3/assets/insert_row_below.png": "cea46607b37038f71c0fec22341b80e4",
"assets/packages/quill_html_editor_v3/assets/insert_table.png": "c8f041a07bc6b8e4010ccf93ba4c291d",
"assets/packages/quill_html_editor_v3/assets/scripts/quill_2.0.0_4_min.js": "5a1771d0d53c0028bab67fa1817dd8e7",
"assets/packages/syncfusion_flutter_pdfviewer/assets/fonts/RobotoMono-Regular.ttf": "5b04fdfec4c8c36e8ca574e40b7148bb",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/highlight.png": "2aecc31aaa39ad43c978f209962a985c",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/squiggly.png": "68960bf4e16479abb83841e54e1ae6f4",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/strikethrough.png": "72e2d23b4cdd8a9e5e9cadadf0f05a3f",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/dark/underline.png": "59886133294dd6587b0beeac054b2ca3",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/highlight.png": "2fbda47037f7c99871891ca5e57e030b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/squiggly.png": "9894ce549037670d25d2c786036b810b",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/strikethrough.png": "26f6729eee851adb4b598e3470e73983",
"assets/packages/syncfusion_flutter_pdfviewer/assets/icons/light/underline.png": "a98ff6a28215341f764f96d627a5d0f5",
"assets/packages/wakelock_plus/assets/no_sleep.js": "7748a45cd593f33280669b29c2c8919a",
"assets/packages/youtube_player_iframe/assets/player.html": "663ba81294a9f52b1afe96815bb6ecf9",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"dev_proxy.json": "4b7882b6bc0b484f33ff09ce345e5fc7",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"firebase-messaging-sw.js": "1d0f4719eb951699cd4aae180ab6d237",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "2b1779aea2e42ef9b9098d87b0173f9b",
"icons/firebase_logo.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "0736328757d51f420072d4805f5d1438",
"/": "0736328757d51f420072d4805f5d1438",
"main.dart.js": "afa0867456c7632800807e9f0e1ecf43",
"manifest.json": "0b91e30ff43a736207d7eb3901b96cf3",
"splash/img/dark-1x.png": "7c10cc44ad42e6fd5445479d4ee39afd",
"splash/img/dark-2x.png": "81e5e6c6456c1ff15265b97cae03f2b6",
"splash/img/dark-3x.png": "a0d11ff837a787fd3b46ef9b7042e029",
"splash/img/dark-4x.png": "3aa136d85f9b882e84bd9558df318757",
"splash/img/light-1x.png": "7c10cc44ad42e6fd5445479d4ee39afd",
"splash/img/light-2x.png": "81e5e6c6456c1ff15265b97cae03f2b6",
"splash/img/light-3x.png": "a0d11ff837a787fd3b46ef9b7042e029",
"splash/img/light-4x.png": "3aa136d85f9b882e84bd9558df318757",
"version.json": "132abd73be843920be62d6fad331af5d"};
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
