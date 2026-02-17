export default {
    name: 'article',
    title: 'Article',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Title',
            type: 'string',
            validation: Rule => Rule.required()
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96
            },
            validation: Rule => Rule.required()
        },
        {
            name: 'author',
            title: 'Author',
            type: 'string'
        },
        {
            name: 'mainImage',
            title: 'Main Image',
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
                    { title: 'Engineering', value: 'Engineering' },
                    { title: 'General', value: 'General' }
                ]
            }
        },
        {
            name: 'excerpt',
            title: 'Excerpt',
            type: 'text',
            rows: 3
        },
        {
            name: 'body',
            title: 'Body',
            type: 'array',
            of: [{ type: 'block' }]
        },
        {
            name: 'publishedAt',
            title: 'Published At',
            type: 'datetime'
        },
        {
            name: 'featured',
            title: 'Featured',
            type: 'boolean',
            description: 'Display this article on the homepage'
        }
    ],
    preview: {
        select: {
            title: 'title',
            author: 'author',
            media: 'mainImage'
        }
    }
}
