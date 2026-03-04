let verse = ['John 3:16 – "For God so loved the world that He gave His only Son, that whoever believes in Him shall not perish but have eternal life."', 'Philippians 4:13 – "I can do all things through Christ who strengthens me."',
    'Jeremiah 29:11 – "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."',
    'Psalm 23:1 – "The Lord is my shepherd; I shall not want."',
    'Romans 8:28 – "And we know that in all things God works for the good of those who love Him."',
    'Proverbs 3:5-6 – "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to Him, and He will make your paths straight."',
    'Isaiah 40:31 – "But those who hope in the Lord will renew their strength. They will soar on wings like eagles."',
    'Matthew 5:16 – "Let your light shine before others, that they may see your good deeds and glorify your Father in heaven."',
    'Psalm 46:10 – "Be still, and know that I am God."',
    '1 Corinthians 13:4-5 – "Love is patient, love is kind. It does not envy, it does not boast, it is not proud."',
    'Hebrews 11:1 – "Now faith is confidence in what we hope for and assurance about what we do not see."',
    'Matthew 6:33 – "But seek first the kingdom of God and His righteousness, and all these things will be given to you as well."',
    'Psalm 37:4 – "Take delight in the Lord, and He will give you the desires of your heart."',
    '2 Timothy 1:7 – "For God gave us a spirit not of fear but of power and love and self-control."',
    'James 1:5 – "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you."',
    'Romans 12:2 – "Do not conform to the pattern of this world, but be transformed by the renewing of your mind."',
    'John 14:6 – "Jesus answered, I am the way and the truth and the life. No one comes to the Father except through me.',
    'Isaiah 41:10 – "So do not fear, for I am with you; do not be dismayed, for I am your God."',
    '1 Peter 5:7 – "Cast all your anxiety on Him because He cares for you."',
    'Psalm 119:105 – "Your word is a lamp to my feet and a light to my path."',
]
let btn = document.getElementById("btn");


btn.addEventListener('click', function(){
let random = Math.floor(Math.random() * 20);
console.log(verse[random]);
let text = document.getElementById("text");
text.textContent = verse[random];
})