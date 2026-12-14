
export type VideoShot = {
  title: string;
  description: string;
  tip: string;
  image: string;
};

export type VideoGuide = VideoShot[];

export const videoGuides: Record<string, Record<string, VideoGuide>> = {
  "Food & Beverage": {
    "Coffee shop promotional video": [
      {
        title: "Show the coffee shop entrance",
        description: "Record the front entrance and signboard so viewers can recognise the café.",
        tip: "Stand opposite the entrance and slowly move your phone forward.",
        image: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=900",
      },
      {
        title: "Capture coffee being prepared",
        description: "Film the barista preparing coffee using the coffee machine.",
        tip: "Stand to the side so the machine and the barista's hands are visible.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900",
      },
      {
        title: "Record milk being poured",
        description: "Capture milk flowing into a cup of espresso.",
        tip: "Move closer and keep the pouring action in the centre of the frame.",
        image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=900",
      },
      {
        title: "Show the finished coffee",
        description: "Record a close-up of the finished coffee, including its foam or latte art.",
        tip: "Place the cup near a window for soft natural light.",
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=900",
      },
      {
        title: "Capture the café atmosphere",
        description: "Show customers, seating, tables and the interior of the café.",
        tip: "Record a slow, steady pan across the seating area.",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900",
      },
      {
        title: "Finish with a coffee hero shot",
        description: "Record your best-looking coffee cup with the café background behind it.",
        tip: "Keep the cup sharp and let the background appear slightly blurred.",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900",
      },
    ],

    "Restaurant food showcase": [
      {
        title: "Reveal the restaurant interior",
        description: "Show the dining space, tables and overall restaurant atmosphere.",
        tip: "Hold your phone horizontally or vertically and move slowly.",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900",
      },
      {
        title: "Capture the chef preparing food",
        description: "Film the chef cooking or plating a dish in the kitchen.",
        tip: "Frame the chef's hands and the food clearly.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900",
      },
      {
        title: "Record food being served",
        description: "Capture a plate being placed on the dining table.",
        tip: "Keep the plate in the centre while it is being served.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
      },
      {
        title: "Show the food close-up",
        description: "Record the texture, toppings and details of the finished dish.",
        tip: "Move close without making the food look out of focus.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
      },
      {
        title: "Capture the dining experience",
        description: "Show people enjoying their meal and the restaurant environment.",
        tip: "Ask permission before recording identifiable customers.",
        image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900",
      },
      {
        title: "End with the signature dish",
        description: "Capture the restaurant's most attractive or popular dish as the final shot.",
        tip: "Use a clean background and keep the dish well lit.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900",
      },
    ],

    "Product and menu promotion": [
      {
        title: "Show the complete menu",
        description: "Record the menu board or printed menu so viewers can see the available choices.",
        tip: "Keep the camera straight to make the menu readable.",
        image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=900",
      },
      {
        title: "Introduce the featured product",
        description: "Place the featured drink or food item in front of the camera.",
        tip: "Use a simple background that does not distract from the product.",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=900",
      },
      {
        title: "Capture the ingredients",
        description: "Show the ingredients arranged before the food or drink is prepared.",
        tip: "Arrange the ingredients neatly and film from above.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
      },
      {
        title: "Film the preparation process",
        description: "Record the main preparation action, such as mixing, blending or assembling.",
        tip: "Keep the important action visible throughout the clip.",
        image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900",
      },
      {
        title: "Show the final product from above",
        description: "Capture the complete dish or drink from a top-down camera angle.",
        tip: "Keep the camera directly above the product.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900",
      },
      {
        title: "Finish with a promotional shot",
        description: "Record the finished product with its name, packaging or menu setting visible.",
        tip: "Leave some clear space in the frame for a promotional title during editing.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900",
      },
    ],

    "Behind-the-scenes kitchen video": [
      {
        title: "Introduce the kitchen",
        description: "Show the kitchen workspace and the equipment used to prepare food.",
        tip: "Choose a clean angle that shows the working area.",
        image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=900",
      },
      {
        title: "Capture ingredient preparation",
        description: "Record vegetables or other ingredients being washed, chopped or arranged.",
        tip: "Focus on the hands and the preparation surface.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
      },
      {
        title: "Film the cooking action",
        description: "Capture food being stirred, fried or cooked in a pan.",
        tip: "Keep a safe distance from heat and hot oil.",
        image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=900",
      },
      {
        title: "Show the chef at work",
        description: "Record the chef working at the stove or preparing a dish.",
        tip: "Keep the chef and the cooking action in the same frame.",
        image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=900",
      },
      {
        title: "Capture food plating",
        description: "Film the chef arranging the finished food on a serving plate.",
        tip: "Move closer to show the final touches.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",
      },
      {
        title: "Reveal the completed dish",
        description: "Show the final dish ready to leave the kitchen.",
        tip: "Capture the plate in good light before it is served.",
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900",
      },
    ],
  },

  "Fashion & Clothing": {
    "New collection launch": [
      {
        title: "Reveal the new collection",
        description: "Show several new outfits together to introduce the collection.",
        tip: "Arrange the outfits neatly and record a slow reveal.",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900",
      },
      {
        title: "Show the collection on display",
        description: "Record clothes hanging neatly on racks or arranged in a showroom.",
        tip: "Move your camera slowly along the clothing rack.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
      },
      {
        title: "Capture the outfit details",
        description: "Show the patterns, colours, fabric and special design features.",
        tip: "Move close enough to make the details clearly visible.",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900",
      },
      {
        title: "Show a complete styled outfit",
        description: "Record a complete outfit with matching accessories and footwear.",
        tip: "Keep the entire outfit visible in the frame.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      },
      {
        title: "Record the collection in motion",
        description: "Film a model walking while wearing one of the new collection outfits.",
        tip: "Keep enough distance to capture the complete movement.",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
      },
      {
        title: "Finish with the collection hero shot",
        description: "Capture your strongest outfit or collection display for the final scene.",
        tip: "Choose the most attractive outfit and use a clean background.",
        image: "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=900",
      },
    ],

    "Clothing product showcase": [
      {
        title: "Show the complete clothing product",
        description: "Record the entire garment so viewers can understand its shape and design.",
        tip: "Place it against a clean background and keep all edges visible.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900",
      },
      {
        title: "Capture the fabric texture",
        description: "Film a close-up of the fabric to show its texture and material.",
        tip: "Move close slowly and tap to focus on the fabric.",
        image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=900",
      },
      {
        title: "Show stitching and design details",
        description: "Record buttons, collars, zips, seams and other special details.",
        tip: "Capture each important detail separately.",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=900",
      },
      {
        title: "Show the product from different angles",
        description: "Record the front, side and back of the garment.",
        tip: "Keep the product in the same position while changing angles.",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=900",
      },
      {
        title: "Demonstrate how it looks when worn",
        description: "Record a person wearing the garment so customers can see its fit.",
        tip: "Capture the full outfit without cutting off the frame.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      },
      {
        title: "Finish with the product hero shot",
        description: "Capture the garment in its best presentation for the final scene.",
        tip: "Use balanced lighting and avoid a distracting background.",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900",
      },
    ],

    "Fashion model reel": [
      {
        title: "Introduce the model",
        description: "Record the model standing confidently and looking towards the camera.",
        tip: "Keep the model's complete outfit visible.",
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
      },
      {
        title: "Capture the model walking",
        description: "Film the model walking naturally towards or across the camera.",
        tip: "Keep your phone steady and follow the model smoothly.",
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900",
      },
      {
        title: "Show the outfit in a turning shot",
        description: "Record the model slowly turning to show the outfit from different sides.",
        tip: "Keep the camera at a steady height.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      },
      {
        title: "Capture a fabric movement shot",
        description: "Film the model moving naturally so the fabric flows and moves.",
        tip: "Use a gentle movement rather than asking for a sudden turn.",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=900",
      },
      {
        title: "Record a portrait close-up",
        description: "Capture the model's face, styling and upper-body outfit details.",
        tip: "Focus on the eyes and use soft natural light.",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
      },
      {
        title: "End with a signature pose",
        description: "Record the model holding a confident final pose for the ending.",
        tip: "Leave a little space around the model for editing.",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900",
      },
    ],

    "Boutique promotional video": [
      {
        title: "Reveal the boutique entrance",
        description: "Show the shop entrance, name board and storefront.",
        tip: "Start with a wide view and slowly move towards the entrance.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
      },
      {
        title: "Show the boutique interior",
        description: "Record the clothing racks, shelves and overall store arrangement.",
        tip: "Move slowly through the store and keep the camera level.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900",
      },
      {
        title: "Capture the clothing collection",
        description: "Show different outfits arranged neatly inside the boutique.",
        tip: "Capture a few attractive pieces rather than rushing through everything.",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900",
      },
      {
        title: "Show a staff styling moment",
        description: "Record a staff member arranging an outfit or helping display a garment.",
        tip: "Keep the clothing and the styling action visible.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      },
      {
        title: "Capture the customer experience",
        description: "Show a customer browsing or looking at clothing, with their permission.",
        tip: "Ask permission before filming identifiable customers.",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
      },
      {
        title: "Finish with the boutique highlight",
        description: "Capture the most attractive collection display or boutique feature.",
        tip: "Choose a clean composition that makes the store memorable.",
        image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=900",
      },
    ],
  },

  "Weddings & Events": {
    "Pre-wedding film": [
      {
        title: "Capture the location",
        description: "Show the garden, beach or venue where the couple's pre-wedding shoot will happen.",
        tip: "Start with a wide shot to introduce the location.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
      },
      {
        title: "Record the couple together",
        description: "Capture the couple standing together and looking at each other naturally.",
        tip: "Give them simple directions and avoid stiff poses.",
        image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900",
      },
      {
        title: "Capture a walking moment",
        description: "Film the couple walking together while holding hands.",
        tip: "Walk backwards carefully or film from a safe stationary position.",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900",
      },
      {
        title: "Show a romantic close-up",
        description: "Record a close view of the couple smiling or sharing a gentle moment.",
        tip: "Keep the background soft and focus on their expressions.",
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900",
      },
      {
        title: "Capture outfit details",
        description: "Show the couple's clothing, jewellery and other styling details.",
        tip: "Record separate close-ups of important details.",
        image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900",
      },
      {
        title: "Finish with a cinematic couple shot",
        description: "Record the couple together against the most beautiful background at the location.",
        tip: "Use a steady wide shot and leave a little space around them.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900",
      },
    ],

    "Wedding highlights": [
      {
        title: "Show the wedding venue",
        description: "Capture the decorated wedding hall, stage or outdoor ceremony location.",
        tip: "Record a wide shot before guests fill the space.",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
      },
      {
        title: "Capture the wedding decorations",
        description: "Show flowers, stage decorations, lighting and table arrangements.",
        tip: "Record close-ups of the most attractive decorative details.",
        image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
      },
      {
        title: "Record the bride's preparation",
        description: "Capture the bride's final outfit, jewellery or preparation moments.",
        tip: "Ask permission and work calmly without interrupting preparations.",
        image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=900",
      },
      {
        title: "Capture the groom's preparation",
        description: "Show the groom getting ready and adjusting his wedding outfit.",
        tip: "Record natural preparation moments and outfit details.",
        image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=900",
      },
      {
        title: "Show the couple's ceremony moment",
        description: "Capture the couple together during an important wedding ceremony moment.",
        tip: "Keep the couple in focus and respect the ceremony.",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
      },
      {
        title: "End with the couple's portrait",
        description: "Record a beautiful final portrait of the newly married couple.",
        tip: "Use a clean background and steady framing.",
        image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=900",
      },
    ],

    "Engagement video": [
      {
        title: "Reveal the engagement setup",
        description: "Show the decorated engagement stage, flowers and celebration space.",
        tip: "Begin with a wide shot of the complete setup.",
        image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
      },
      {
        title: "Capture the rings",
        description: "Record a close-up of the engagement rings before or after the exchange.",
        tip: "Place the rings on a clean surface with soft lighting.",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=900",
      },
      {
        title: "Record the couple's entrance",
        description: "Film the couple entering the engagement celebration together.",
        tip: "Keep enough distance to show their complete entrance.",
        image: "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=900",
      },
      {
        title: "Capture the ring exchange",
        description: "Record the moment when the couple exchanges rings.",
        tip: "Focus on their hands and the ring during the exchange.",
        image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?w=900",
      },
      {
        title: "Show family celebrations",
        description: "Capture family members congratulating the couple and celebrating together.",
        tip: "Ask permission before recording close-up guest shots.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
      },
      {
        title: "Finish with a couple portrait",
        description: "Capture the engaged couple together in a beautiful final frame.",
        tip: "Keep their faces clear and the background uncluttered.",
        image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=900",
      },
    ],

    "Birthday celebration film": [
      {
        title: "Show the birthday decorations",
        description: "Capture the balloons, banners, lights and decorated celebration area.",
        tip: "Record a wide view of the decorated space.",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
      },
      {
        title: "Capture the birthday cake",
        description: "Record a close-up of the birthday cake and its decoration.",
        tip: "Keep the cake in focus and avoid harsh lighting.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900",
      },
      {
        title: "Record the birthday person",
        description: "Capture the birthday person arriving or enjoying the celebration.",
        tip: "Film natural expressions rather than forcing poses.",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
      },
      {
        title: "Show the cake-cutting moment",
        description: "Film the birthday person cutting the cake.",
        tip: "Keep the cake and the person's hands visible.",
        image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=900",
      },
      {
        title: "Capture the celebration",
        description: "Record guests clapping, smiling and celebrating together.",
        tip: "Capture a few short clips of genuine reactions.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
      },
      {
        title: "Finish with a birthday group shot",
        description: "Capture the birthday person with friends and family in one final frame.",
        tip: "Make sure everyone is visible before recording.",
        image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
      },
    ],
  },

  "Personal Creators": {
    "Travel vlog": [
      {
        title: "Introduce the destination",
        description: "Show the main location, landscape or city where your travel story begins.",
        tip: "Use a wide shot to show the surroundings.",
        image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=900",
      },
      {
        title: "Capture your journey",
        description: "Record the road, train or other transport during your journey.",
        tip: "Keep your phone steady and film safely from a suitable position.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
      },
      {
        title: "Show the local experience",
        description: "Film a local market, street, attraction or interesting place.",
        tip: "Capture a few short clips instead of one long recording.",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=900",
      },
      {
        title: "Record yourself exploring",
        description: "Capture yourself walking through or exploring the destination.",
        tip: "Ask someone to film you or use a stable phone stand.",
        image: "https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=900",
      },
      {
        title: "Capture a scenic detail",
        description: "Show an interesting detail such as local food, architecture or nature.",
        tip: "Move close to the subject and keep it in focus.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
      },
      {
        title: "End with the best destination view",
        description: "Record the most memorable landscape or attraction from your trip.",
        tip: "Hold the camera steady for a few seconds.",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
      },
    ],

    "Lifestyle reel": [
      {
        title: "Show your daily environment",
        description: "Capture your room, workspace or surroundings to introduce your lifestyle.",
        tip: "Tidy the frame and use natural light.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
      },
      {
        title: "Record your morning routine",
        description: "Film a real morning activity such as making coffee or preparing your day.",
        tip: "Capture the action in short, clear clips.",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900",
      },
      {
        title: "Capture a personal activity",
        description: "Show yourself reading, working, cooking or doing a favourite activity.",
        tip: "Place your phone at a stable angle before starting.",
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=900",
      },
      {
        title: "Show a close-up detail",
        description: "Record a close-up of an object or activity that represents your routine.",
        tip: "Keep the main subject sharp and avoid clutter.",
        image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=900",
      },
      {
        title: "Capture yourself in motion",
        description: "Film yourself walking, working or moving naturally through your routine.",
        tip: "Use a tripod or ask someone to record you.",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
      },
      {
        title: "Finish with your favourite moment",
        description: "Record a final scene that expresses the mood of your lifestyle reel.",
        tip: "Choose a visually clean and well-lit frame.",
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900",
      },
    ],

    "Fitness video": [
      {
        title: "Introduce your workout space",
        description: "Show the gym, workout area or exercise space before starting.",
        tip: "Use a wide shot to show the equipment and space.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
      },
      {
        title: "Record your warm-up",
        description: "Capture yourself doing a warm-up exercise before the main workout.",
        tip: "Keep your full body visible in the frame.",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900",
      },
      {
        title: "Show the main exercise",
        description: "Record the main workout movement clearly from a useful camera angle.",
        tip: "Choose an angle that shows the exercise safely and clearly.",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=900",
      },
      {
        title: "Capture a close-up detail",
        description: "Show your hands, equipment or a close-up of the exercise movement.",
        tip: "Keep the camera away from moving equipment.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
      },
      {
        title: "Record the complete exercise",
        description: "Capture the full movement from beginning to end.",
        tip: "Use a steady camera and avoid cutting off your body.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900",
      },
      {
        title: "Finish with a workout result",
        description: "Show your completed workout, cooldown or final fitness moment.",
        tip: "Capture a natural ending rather than forcing a pose.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900",
      },
    ],

    "Personal brand introduction": [
      {
        title: "Introduce yourself on camera",
        description: "Record yourself facing the camera and introducing who you are.",
        tip: "Look towards the camera lens and speak naturally.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
      },
      {
        title: "Show your working environment",
        description: "Capture your desk, studio, workspace or professional environment.",
        tip: "Keep the space organised and well lit.",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900",
      },
      {
        title: "Demonstrate your skills",
        description: "Record yourself performing an activity related to your profession or talent.",
        tip: "Make the actual work clearly visible.",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
      },
      {
        title: "Capture your tools",
        description: "Show the equipment, software or materials you use in your work.",
        tip: "Record separate close-ups of important tools.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
      },
      {
        title: "Show yourself working",
        description: "Film a natural scene of you working, creating or helping someone.",
        tip: "Use a side angle to make the scene feel natural.",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
      },
      {
        title: "End with a confident introduction",
        description: "Record a final shot of yourself with a short message about what you offer.",
        tip: "Keep your face clearly visible and speak with confidence.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900",
      },
    ],
  },

  "Education & Business": {
    "Educational tutorial": [
      {
        title: "Introduce the topic",
        description: "Start with a clear shot of yourself introducing the lesson or topic.",
        tip: "Look at the camera and explain what viewers will learn.",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
      },
      {
        title: "Show your learning materials",
        description: "Capture your notebook, textbook, presentation or learning resources.",
        tip: "Keep the important text readable in the frame.",
        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=900",
      },
      {
        title: "Explain the main concept",
        description: "Record yourself explaining the main idea using a board or presentation.",
        tip: "Use a medium shot so both you and the teaching material are visible.",
        image: "https://images.unsplash.com/photo-1584697964358-3e14ca57658b?w=900",
      },
      {
        title: "Demonstrate an example",
        description: "Show a practical example, calculation or demonstration related to the topic.",
        tip: "Move the camera closer so the example can be seen clearly.",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=900",
      },
      {
        title: "Capture the learning process",
        description: "Show a learner practising, writing notes or following the lesson.",
        tip: "Capture a natural learning moment.",
        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=900",
      },
      {
        title: "End with a lesson summary",
        description: "Record yourself summarising the key points and closing the tutorial.",
        tip: "Keep the final message short and clear.",
        image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=900",
      },
    ],

    "Technology explainer": [
      {
        title: "Introduce the technology",
        description: "Start with a clear shot of the device, software or technology you will explain.",
        tip: "Make the main subject visible from the beginning.",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
      },
      {
        title: "Show the device or product",
        description: "Capture the complete device from the front and other useful angles.",
        tip: "Use a clean background and steady camera.",
        image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900",
      },
      {
        title: "Show its important features",
        description: "Record close-ups of the buttons, screen, components or main features.",
        tip: "Move slowly and keep each feature in focus.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
      },
      {
        title: "Demonstrate how it works",
        description: "Record the device or software being used in a real situation.",
        tip: "Show the action clearly without blocking the screen.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
      },
      {
        title: "Explain the practical benefit",
        description: "Show how the technology helps solve a problem or complete a task.",
        tip: "Use a real example instead of only describing features.",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900",
      },
      {
        title: "Finish with the complete product",
        description: "End with a clean hero shot of the technology you explained.",
        tip: "Keep the product centred and the background uncluttered.",
        image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900",
      },
    ],

    "Business introduction": [
      {
        title: "Show the business exterior",
        description: "Capture the storefront, office entrance or business location.",
        tip: "Use a wide shot that clearly shows the place.",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
      },
      {
        title: "Reveal the business interior",
        description: "Show the workspace, shop interior or customer area.",
        tip: "Move slowly through the space.",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900",
      },
      {
        title: "Show your products or services",
        description: "Capture the main products, services or work your business provides.",
        tip: "Choose the most important offering as your subject.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
      },
      {
        title: "Introduce your team",
        description: "Record team members working together or assisting customers.",
        tip: "Ask permission before filming people.",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
      },
      {
        title: "Show the customer experience",
        description: "Capture a real customer interaction or service demonstration.",
        tip: "Keep the interaction natural and respectful of privacy.",
        image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900",
      },
      {
        title: "Finish with your business identity",
        description: "End with a clear shot of your business name, logo or signature product.",
        tip: "Keep the branding easy to read.",
        image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900",
      },
    ],

    "Course promotion": [
      {
        title: "Introduce the course",
        description: "Show yourself presenting the course and the subject it teaches.",
        tip: "Start with a confident and welcoming introduction.",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900",
      },
      {
        title: "Show the course content",
        description: "Capture the course modules, lessons or learning materials.",
        tip: "Make the lesson headings readable.",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",
      },
      {
        title: "Demonstrate a lesson",
        description: "Record a short sample of an actual lesson or teaching demonstration.",
        tip: "Show the instructor and learning material clearly.",
        image: "https://images.unsplash.com/photo-1584697964358-3e14ca57658b?w=900",
      },
      {
        title: "Show practical learning",
        description: "Capture a learner practising a skill or completing an activity.",
        tip: "Focus on the activity rather than posing.",
        image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=900",
      },
      {
        title: "Highlight the learning environment",
        description: "Show the classroom, online learning setup or course workspace.",
        tip: "Use a clean, well-lit frame.",
        image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900",
      },
      {
        title: "End with a course invitation",
        description: "Finish with yourself inviting viewers to explore or join the course.",
        tip: "Look at the camera and keep your call to action clear.",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900",
      },
    ],
  },

  "Entertainment": {
    "Short film": [
      {
        title: "Establish the scene",
        description: "Introduce the location where your short film begins.",
        tip: "Use a wide shot to show the surroundings.",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900",
      },
      {
        title: "Introduce your character",
        description: "Show the main character in a clear medium or portrait shot.",
        tip: "Keep the character's face visible.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
      },
      {
        title: "Record the main action",
        description: "Film the important action that moves your story forward.",
        tip: "Record the action from a steady camera position.",
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=900",
      },
      {
        title: "Capture an emotional close-up",
        description: "Show the character's expression during an important moment.",
        tip: "Focus on the face and keep the background simple.",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
      },
      {
        title: "Film a supporting scene",
        description: "Capture an additional location or object that helps tell the story.",
        tip: "Choose a shot that connects naturally with the main action.",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=900",
      },
      {
        title: "Record the final scene",
        description: "Film the closing moment that gives your short film a clear ending.",
        tip: "Hold the final frame for a few seconds.",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900",
      },
    ],

    "Dance video": [
      {
        title: "Introduce the dance space",
        description: "Show the complete location where the dance performance will happen.",
        tip: "Use a wide shot and check the lighting.",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900",
      },
      {
        title: "Show the dancer's starting pose",
        description: "Record the dancer in the starting position before the music begins.",
        tip: "Keep the full body inside the frame.",
        image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=900",
      },
      {
        title: "Capture the main dance movement",
        description: "Record the main choreography from beginning to end.",
        tip: "Use a fixed camera angle to show the full movement.",
        image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=900",
      },
      {
        title: "Record a movement close-up",
        description: "Capture an expressive hand movement, footwork or dance detail.",
        tip: "Keep the movement clear and in focus.",
        image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=900",
      },
      {
        title: "Show the performance energy",
        description: "Record a complete performance with expressive movement and energy.",
        tip: "Avoid cutting off the dancer's hands or feet.",
        image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=900",
      },
      {
        title: "Finish with the final pose",
        description: "Capture the ending pose after the final dance movement.",
        tip: "Keep recording briefly after the pose.",
        image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=900",
      },
    ],

    "Comedy sketch": [
      {
        title: "Establish the comedy setting",
        description: "Show the room, location or situation where the sketch takes place.",
        tip: "Keep the background simple and relevant.",
        image: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=900",
      },
      {
        title: "Introduce the characters",
        description: "Show the people involved in the comedy scene.",
        tip: "Give each character a clear introduction.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900",
      },
      {
        title: "Record the conversation",
        description: "Film the dialogue between the characters.",
        tip: "Make sure the camera captures the speaker clearly.",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900",
      },
      {
        title: "Capture the reaction",
        description: "Record the character's reaction to the funny situation.",
        tip: "Leave a little space around the reaction for editing.",
        image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
      },
      {
        title: "Show the main punchline",
        description: "Film the central funny action or unexpected moment.",
        tip: "Keep the camera steady so viewers can follow the joke.",
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900",
      },
      {
        title: "Record the ending",
        description: "Capture the final reaction or closing moment of the sketch.",
        tip: "Allow the final expression to remain on screen briefly.",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900",
      },
    ],

    "Music video": [
      {
        title: "Introduce the performance location",
        description: "Show the location and atmosphere where the music video will be filmed.",
        tip: "Choose a location that matches the song's mood.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
      },
      {
        title: "Introduce the performer",
        description: "Record the singer or musician in a clear opening shot.",
        tip: "Keep the performer centred and well lit.",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900",
      },
      {
        title: "Capture the singing or playing",
        description: "Film the performer singing or playing an instrument.",
        tip: "Record a complete take so it can be matched with the music later.",
        image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900",
      },
      {
        title: "Show instrument details",
        description: "Capture close-ups of the instrument, microphone or performance details.",
        tip: "Focus on one detail at a time.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=900",
      },
      {
        title: "Capture the performance atmosphere",
        description: "Record the wider performance, stage or surrounding environment.",
        tip: "Use a wide angle to show the atmosphere.",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900",
      },
      {
        title: "Finish with a signature performance shot",
        description: "Capture a memorable final shot of the performer or instrument.",
        tip: "End on a clear, steady frame.",
        image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
      },
    ],
  },

};
