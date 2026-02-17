export default {
    name: 'olympiad',
    title: 'Olympiad',
    type: 'document',
    fields: [
        {
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'name',
                maxLength: 96
            },
            validation: Rule => Rule.required()
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
            rows: 4
        },
        {
            name: 'image',
            title: 'Image',
            type: 'image',
            options: {
                hotspot: true
            }
        },
        {
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: [
                    { title: 'Mathematics', value: 'Mathematics' },
                    { title: 'Physics', value: 'Physics' },
                    { title: 'Chemistry', value: 'Chemistry' },
                    { title: 'Biology', value: 'Biology' },
                    { title: 'Computer Science', value: 'Computer Science' },
                    { title: 'Astronomy', value: 'Astronomy' },
                    { title: 'Multi-Subject', value: 'Multi-Subject' }
                ]
            }
        },
        {
            name: 'date',
            title: 'Event Date',
            type: 'datetime',
            validation: Rule => Rule.required()
        },
        {
            name: 'deadline',
            title: 'Registration Deadline',
            type: 'datetime'
        },
        {
            name: 'registrationLink',
            title: 'Registration Link',
            type: 'url'
        }
    ],
    preview: {
        select: {
            title: 'name',
            subtitle: 'category',
            media: 'image'
        }
    }
}
