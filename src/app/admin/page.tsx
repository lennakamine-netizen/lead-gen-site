"use client"

import { useState, useEffect, useCallback } from "react"
import { siteConfig } from "../../../config/site-config"

interface Lead {
  id: string
  name: string
  phone: string
  email: string
  message: string
  sourceUrl: string
  utm_source: string
  utm_medium: string
  utm_campaign: string
  status: string
  timestamp: string
}

interface CallRecord {
  id: string
  type: string
  phoneNumber?: string
  callerNumber?: string
  pageUrl?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  deviceType?: string
  callDuration?: string
  callStatus?: string
  timestamp: string
}

const STATUS_OPTIONS = ["New", "Contacted", "Qualified", "Won", "Lost"] as const
const STATUS_COLORS: Record<string, string> = {
  New: "bg-blue-50 border-blue-200",
  Contacted: "bg-yellow-50 border-yellow-200",
  Qualified: "bg-purple-50 border-purple-200",
  Won: "bg-green-50 border-green-200",
  Lost: "bg-gray-50 border-gray-200",
}
const STATUS_BADGE_COLORS: Record<string, string> = {
  New: "bg-blue-100 text-blue-800",
  Contacted: "bg-yellow-100 text-yellow-800",
  Qualified: "bg-purple-100 text-purple-800",
  Won: "bg-green-100 text-green-800",
  Lost: "bg-gray-100 text-gray-800",
}

export default function AdminDashboard() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [password, setPassword] = useState("")
  const [loginError, setLoginError] = useState("")
  const [leads, setLeads] = useState<Lead[]>([])
  const [calls, setCalls] = useState<CallRecord[]>([])
  const [activeTab, setActiveTab] = useState<"leads" | "calls">("leads")
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [dateFrom, setDateFrom] = useState("")
  const [dateTo, setDateTo] = useState("")

  const fetchData = useCallback(async () => {
    const [leadsRes, callsRes] = await Promise.all([
      fetch("/api/admin/leads"),
      fetch("/api/calls"),
    ])
    if (leadsRes.ok) setLeads(await leadsRes.json())
    else if (leadsRes.status === 401) setIsLoggedIn(false)
    if (callsRes.ok) setCalls(await callsRes.json())
  }, [])

  useEffect(() => {
    if (isLoggedIn) {
      fetchData()
      const interval = setInterval(fetchData, 30000)
      return () => clearInterval(interval)
    }
  }, [isLoggedIn, fetchData])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoginError("")
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    })
    if (res.ok) {
      setIsLoggedIn(true)
    } else {
      setLoginError("Invalid password")
    }
  }

  async function updateStatus(id: string, status: string) {
    const res = await fetch("/api/admin/leads-update", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      )
    }
  }

  // Filtering leads
  const filteredLeads = leads
    .filter((lead) => {
      if (statusFilter !== "All" && lead.status !== statusFilter) return false
      if (search) {
        const q = search.toLowerCase()
        if (
          !lead.name.toLowerCase().includes(q) &&
          !lead.phone.includes(q) &&
          !lead.email.toLowerCase().includes(q)
        )
          return false
      }
      if (dateFrom && new Date(lead.timestamp) < new Date(dateFrom)) return false
      if (dateTo) {
        const to = new Date(dateTo)
        to.setDate(to.getDate() + 1)
        if (new Date(lead.timestamp) >= to) return false
      }
      return true
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  // Filtering calls
  const filteredCalls = calls
    .filter((call) => {
      if (dateFrom && new Date(call.timestamp) < new Date(dateFrom)) return false
      if (dateTo) {
        const to = new Date(dateTo)
        to.setDate(to.getDate() + 1)
        if (new Date(call.timestamp) >= to) return false
      }
      return true
    })
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  // Stats
  const now = new Date()
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - now.getDay())
  startOfWeek.setHours(0, 0, 0, 0)
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  const thisWeek = leads.filter((l) => new Date(l.timestamp) >= startOfWeek).length
  const thisMonth = leads.filter((l) => new Date(l.timestamp) >= startOfMonth).length
  const callsThisWeek = calls.filter((c) => new Date(c.timestamp) >= startOfWeek).length
  const callsThisMonth = calls.filter((c) => new Date(c.timestamp) >= startOfMonth).length
  const statusCounts = STATUS_OPTIONS.reduce(
    (acc, s) => ({ ...acc, [s]: leads.filter((l) => l.status === s).length }),
    {} as Record<string, number>
  )
  const conversionRate = leads.length > 0
    ? ((statusCounts.Won || 0) / leads.length * 100).toFixed(1)
    : "0.0"

  function exportCSV() {
    const headers = ["Date", "Name", "Phone", "Email", "Message", "Status", "Source", "UTM Source", "UTM Medium", "UTM Campaign"]
    const rows = filteredLeads.map((l) => [
      new Date(l.timestamp).toLocaleString(),
      l.name,
      l.phone,
      l.email,
      l.message,
      l.status,
      l.sourceUrl,
      l.utm_source,
      l.utm_medium,
      l.utm_campaign,
    ])
    const csv = [headers, ...rows].map((row) =>
      row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
    ).join("\n")

    const blob = new Blob([csv], { type: "text/csv" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `leads-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Login screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{siteConfig.businessName}</h1>
          <p className="text-sm text-gray-500 mb-6">Admin Dashboard</p>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 mb-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            autoFocus
          />
          {loginError && <p className="text-red-600 text-sm mb-3">{loginError}</p>}
          <button
            type="submit"
            className="w-full rounded-lg py-3 text-white font-semibold transition hover:opacity-90"
            style={{ backgroundColor: siteConfig.primaryColor }}
          >
            Login
          </button>
        </form>
      </div>
    )
  }

  // Dashboard
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">{siteConfig.businessName}</h1>
            <p className="text-sm text-gray-500">Lead Dashboard</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Tabs */}
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setActiveTab("leads")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "leads"
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Leads ({leads.length})
              </button>
              <button
                onClick={() => setActiveTab("calls")}
                className={`px-4 py-2 text-sm font-medium transition ${
                  activeTab === "calls"
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
              >
                Calls ({calls.length})
              </button>
            </div>
            {activeTab === "leads" && (
              <button
                onClick={exportCSV}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
              >
                Export CSV
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3 mb-6">
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <p className="text-xs text-gray-500 uppercase">Leads/Week</p>
            <p className="text-2xl font-bold text-gray-900">{thisWeek}</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <p className="text-xs text-gray-500 uppercase">Leads/Month</p>
            <p className="text-2xl font-bold text-gray-900">{thisMonth}</p>
          </div>
          {STATUS_OPTIONS.map((s) => (
            <div key={s} className={`rounded-lg p-4 shadow-sm border ${STATUS_COLORS[s]}`}>
              <p className="text-xs text-gray-500 uppercase">{s}</p>
              <p className="text-2xl font-bold text-gray-900">{statusCounts[s] || 0}</p>
            </div>
          ))}
          <div className="bg-white rounded-lg p-4 shadow-sm border">
            <p className="text-xs text-gray-500 uppercase">Conv. Rate</p>
            <p className="text-2xl font-bold text-green-600">{conversionRate}%</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg p-4 shadow-sm border mb-4 flex flex-wrap gap-3 items-end">
          {activeTab === "leads" && (
            <>
              <div className="flex-1 min-w-[200px]">
                <label className="text-xs text-gray-500 block mb-1">Search</label>
                <input
                  type="text"
                  placeholder="Name or phone..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                >
                  <option>All</option>
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </>
          )}
          <div>
            <label className="text-xs text-gray-500 block mb-1">From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 block mb-1">To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Leads Table */}
        {activeTab === "leads" && (
          <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50 text-left text-xs uppercase text-gray-500">
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Phone</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Message</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-gray-400">
                      No leads found.
                    </td>
                  </tr>
                ) : (
                  filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className={`border-b ${STATUS_COLORS[lead.status] || ""} hover:bg-gray-50/50 transition`}
                    >
                      <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                        {new Date(lead.timestamp).toLocaleDateString()}{" "}
                        <span className="text-gray-400">
                          {new Date(lead.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
                      <td className="px-4 py-3">
                        <a
                          href={`tel:${lead.phone}`}
                          className="font-medium hover:underline"
                          style={{ color: siteConfig.primaryColor }}
                        >
                          {lead.phone}
                        </a>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{lead.email || "—"}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-[200px] truncate">{lead.message || "—"}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {lead.utm_source
                          ? `${lead.utm_source}/${lead.utm_medium}`
                          : "Direct"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold border-0 cursor-pointer ${STATUS_BADGE_COLORS[lead.status] || ""}`}
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
            <p className="px-4 py-3 text-sm text-gray-400 text-center border-t">
              Showing {filteredLeads.length} of {leads.length} leads
            </p>
          </div>
        )}

        {/* Calls Table */}
        {activeTab === "calls" && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <p className="text-xs text-gray-500 uppercase">Calls This Week</p>
                <p className="text-2xl font-bold text-gray-900">{callsThisWeek}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <p className="text-xs text-gray-500 uppercase">Calls This Month</p>
                <p className="text-2xl font-bold text-gray-900">{callsThisMonth}</p>
              </div>
              <div className="bg-white rounded-lg p-4 shadow-sm border">
                <p className="text-xs text-gray-500 uppercase">Total Calls</p>
                <p className="text-2xl font-bold text-gray-900">{calls.length}</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-gray-50 text-left text-xs uppercase text-gray-500">
                    <th className="px-4 py-3">Date/Time</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Device</th>
                    <th className="px-4 py-3">Source</th>
                    <th className="px-4 py-3">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCalls.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-gray-400">
                        No calls recorded yet.
                      </td>
                    </tr>
                  ) : (
                    filteredCalls.map((call) => (
                      <tr key={call.id} className="border-b hover:bg-gray-50 transition">
                        <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                          {new Date(call.timestamp).toLocaleDateString()}{" "}
                          <span className="text-gray-400">
                            {new Date(call.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            call.type === "twilio"
                              ? "bg-green-100 text-green-800"
                              : "bg-blue-100 text-blue-800"
                          }`}>
                            {call.type === "twilio" ? "Twilio" : "Click"}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium">
                          {call.callerNumber || call.phoneNumber || "—"}
                        </td>
                        <td className="px-4 py-3 text-gray-500">{call.deviceType || "—"}</td>
                        <td className="px-4 py-3 text-xs text-gray-400">
                          {call.utm_source ? `${call.utm_source}/${call.utm_medium}` : "Direct"}
                        </td>
                        <td className="px-4 py-3 text-gray-500">
                          {call.callDuration ? `${call.callDuration}s` : "—"}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
              <p className="px-4 py-3 text-sm text-gray-400 text-center border-t">
                Showing {filteredCalls.length} of {calls.length} calls
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
