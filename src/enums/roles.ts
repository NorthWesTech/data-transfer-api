export enum Role {
    Employee = 'employee',
    EmployeeCreate = 'employee.create',
    Admin = 'admin',
    // Application user
    Agency = 'agency',
    Influencer = 'influencer',
    User = 'user',
    UserCreate = 'user.create',
    UserUpdate = 'user.update',
    UserDetail = 'user.detail',
    UserList = 'user.list',
    UserDelete = 'user.delete',

    // Content bank
    ContentBankQuery = 'content-bank.query',
    ContentQuery = 'content.query',
    ContentBankActivate = 'content.activate',

    // Company
    CompanyQuery = 'company.query',
    CompanyCreate = 'company.create',
    CompanyUserCreate = 'company.create.user',
    CompanyEmployeeCreate = 'company.create.user',

    // PushNotification
    PushNotificationCreate = 'pushNotification.create',
    PushNotificationUpdate = 'pushNotification.update',
    PushNotificationRead = 'pushNotification.read',

    // Project
    ProjectCreate = 'project.create',
    ProjectUpdate = 'project.update',
    ProjectRead = 'project.read',

    // AppVersion
    AppVersionAll = 'appVersion.all',

    // ContractLevel
    ContractLevelCreate = 'contractLevel.crate',
    ContractLevelUpdate = 'contractLevel.update',
    ContractLevelRead = 'contractLevel.read',

    // ContractTemplate
    ContractTemplateCreate = 'contractTemplate.crate',
    ContractTemplateUpdate = 'contractTemplate.update',
    ContractTemplateRead = 'contractTemplate.read',

    // Country
    CountryAll = 'country.all',

    // Faq
    FaqCreate = 'faq.crate',
    FaqUpdate = 'faq.update',
    FaqRead = 'faq.read',

    // Language
    LanguageCreate = 'language.crate',
    LanguageUpdate = 'language.update',
    LanguageRead = 'language.read',

    // MailTemplate
    MailTemplateCreate = 'mailTemplate.crate',
    MailTemplateUpdate = 'mailTemplate.update',
    MailTemplateRead = 'mailTemplate.read',

    // SocialMedia
    SocialMediaCreate = 'socialMedia.crate',
    SocialMediaUpdate = 'socialMedia.update',
    SocialMediaRead = 'socialMedia.read',

    // VideoLink
    VideoLinkCreate = 'videoLink.crate',
    VideoLinkUpdate = 'videoLink.update',
    VideoLinkRead = 'videoLink.read',

    // CalendarTask
    CalendarCreate = 'calendar.create',
    CalendarRead = 'calendar.read',
    CalendarDelete = 'calendar.delete',

    // CalendarTask
    CalendarTaskCreate = 'calendarTask.create',
    CalendarTaskRead = 'calendarTask.read',
    CalendarTaskUpdate = 'calendarTask.update',
    CalendarTaskDelete = 'calendarTask.delete',

    //User Device
    DeviceRead = 'device.read',
    DeviceDelete = 'device.delete',

    //User Email
    EmailCreate = 'email.crate',
    EmailUpdate = 'email.update',
    EmailRead = 'email.read',

    //User Follower
    FollowerCreate = 'follower.crate',
    FollowerUpdate = 'follower.update',
    FollowerRead = 'follower.read',

    //User Note
    NoteCreate = 'note.crate',
    NoteUpdate = 'note.update',
    NoteRead = 'note.read',

    //User Phone
    PhoneCreate = 'phone.crate',
    PhoneUpdate = 'phone.update',
    PhoneRead = 'phone.read',

    //User Social
    UserSocialCreate = 'userSocial.crate',
    UserSocialUpdate = 'userSocial.update',
    UserSocialRead = 'userSocial.read',

    //Shared Detail
    SharedDetailCreate = 'sharedDetail.crate',
    SharedDetailUpdate = 'sharedDetail.update',
    SharedDetailRead = 'sharedDetail.read',
}
