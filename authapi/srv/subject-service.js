const cds = require('@sap/cds')

module.exports = cds.service.impl(srv => {
    const handleSubjectEvents = (req) => {
        try {
          
            if (req.data.credits >= 10) {
                throw new Error('Maximum 10 credits allowed')
            }
           
            if (!req.data.name || req.data.name.trim() === '') {
                throw new Error('Subject name is required')
            }
            
            if (req.data.credits < 1) {
                throw new Error('Minimum 1 credit required')
            }
            
            return true
        } catch (error) {
            req.error(400, error.message)
            return false
        }
    }
    
    srv.before('SAVE', 'Subjects', req => {
        return handleSubjectEvents(req)
    })
    
    srv.before('CREATE', 'Subjects', req => {
        return handleSubjectEvents(req)
    })
    
    srv.before('UPDATE', 'Subjects', req => {
        return handleSubjectEvents(req)
    })
})