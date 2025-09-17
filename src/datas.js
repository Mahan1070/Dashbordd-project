let xAxisData = [
    {
        "name": 'Jan',
        "Sale": 112_000
    },
    {
        "name": 'Feb',
        "Sale": 99_000
    },
    {
        "name": 'Mar',
        "Sale": 12_090
    },
    {
        "name": 'Apr',
        "Sale": 99_000
    },
    {
        "name": 'May',
        "Sale": 54_000
    },
    {
        "name": 'Jun',
        "Sale": 85_000
    },
    {
        "name": 'Jul',
        "Sale": 34_000
    },
    {
        "name": 'Agu',
        "Sale": 18_598
    },
    {
        "name": 'Sep',
        "Sale": 0
    },
    {
        "name": 'Oct',
        "Sale": 73_078
    },
    {
        "name": 'Nov',
        "Sale": 12_900
    },
    {
        "name": 'Dev',
        "Sale": 97_000
    },
]

const newMembers = [
    {
        id: 1,
        username: 'Mohammad Amin',
        title: 'Web Developer',
        img:'./p-8.jpg'
    },
    {
        id: 2,
        username: 'Sasas Moq',
        title: 'Seo Eng',
                img:'./p-6.jpg'

    },
    {
        id: 3,
        username: 'Zahra Agayi',
        title: 'Weblog',
        img:'./p-7.jpg'
    },
    {
        id: 4,
        username: 'Qadir Yolme',
        title: 'Hacker',
        img:'./p-5.jpg'
        
    },
]

const transactions = [
    {
        id: 1,
        customer: 'Qadir Yolme',
        date: '12 Jun 2022',
        amount: 123,
        status: 'Approved',
        img:'./p-5.jpg'
        
    },
    {
        id: 2,
        customer: 'Amin Saeedi',
        date: '23 Jul 2022',
        amount: 123,
        status: 'Declined',
        img:'./p-4.jpg'

    },
    {
        id: 3,
        customer: 'Mohammad Qol',
        date: '28 May 2022',
        amount: 123,
        status: 'Pending',
        img:'./p-3.jpg'
       
    },
    {
        id: 4,
        customer: 'Mani Khoshbin',
        date: '1 Feb 2022',
        amount: 123,
        status: 'Approved',
        img:'./p-2.jpg'
        
    },
]

let userRows = [
    {
        id: 1,
        username: 'Qadir Yolme',
        avatar: './p-5.jpg',
        status: 'active',
        transaction: '$129.52',
        email: 'Qadir@gmail.com'
    },
    {
        id: 2,
        username: 'Amin Saeedi',
        avatar: './p-4.jpg',
        status: 'not-active',
        transaction: '$110',
        email: 'amin@gmail.com'
    },
    {
        id: 3,
        username: 'Sasan Moq',
        avatar: './p-3.jpg',
        status: 'not-active',
        transaction: '$98',
        email: 'sasan@gmail.com'
    },
    {
        id: 4,
        username: 'Zahra Agayi',
        avatar: './p-7.jpg',
        status: 'active',
        transaction: '$0',
        email: 'zahra@gmail.com'
    },
    {
        id: 5,
        username: 'Nastaran Alizadeh',
        avatar: './p-1.jpg',
        status: 'active',
        transaction: '$55.98',
        email: 'nastaran@gmail.com'
    }
]
let products=[
    {
        id:1,
        title:"Asus",
        avatar:"./Asus.jpg",
        price:1050
    },
      {
        id:2,
        title:"Dell",
        avatar:"./dell.jpg",
        price:1400
    },
      {
        id:3,
        title:"HP",
        avatar:"./hp.jpg",
        price:860
    },
      {
        id:4,
        title:"Acer",
        avatar:"./acer.jpg",
        price:950
    },
]
const productsData = [
    {
        id:1,
        title:"Asuse",
        img:"./../Asus.jpg",
        active: 'Not-Active',
        stock:'in-Stock',
        name: 'Jan',
        sales: 4000,
    },
    {
        id:2,
        title:"Dell",
        img:"./../dell.jpg",
        active: 'Active',
        stock:'Stock',
        name: 'Feb',
        sales: 17000,
    },
    {
        id:3,
        title:"HP",
        img:"./../hp.jpg",
        active: 'Not-Active',
        stock:'in-Stock',
        name: 'Mar',
        sales: 19000,
    },
    {
        id:4,
        title:"Acer",
        img:"./../acer.jpg",
        active: 'Active',
        stock:'in-Stock',
        sales: 6445,

    }
]

export { xAxisData,products, newMembers, transactions, userRows ,productsData}